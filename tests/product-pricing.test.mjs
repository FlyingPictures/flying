import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { getPriceDisplay } from "../lib/product-pricing.ts";
import { NEW_PACKAGE_OFFERS, NEW_PACKAGE_SLUGS } from "../lib/package-catalog.ts";

const confirmedPackageSizes = { vip: 4, celebration: 2, journey: 2, private: 2 };

test("new package prices match the source and the verified Traveler Peek price", async () => {
  const matrix = JSON.parse(await readFile(new URL("../docs/matriz-comercial-paquetes-2026-09-30.json", import.meta.url), "utf8"));
  assert.equal(NEW_PACKAGE_SLUGS.length, 7);
  for (const source of matrix.packages) {
    const offer = NEW_PACKAGE_OFFERS[source.id];
    assert.ok(offer, `Missing ${source.id}`);
    assert.equal(offer.mode, source.mode);
    if (source.id === "charter") {
      assert.equal(offer.pricing.model, "customQuote");
      assert.equal(offer.pricing.primary, null);
      assert.equal(offer.pricing.secondary, null);
      for (const locale of ["es", "en"]) {
        const display = getPriceDisplay(offer.pricing, locale);
        assert.deepEqual(display.rows, []);
        assert.equal(display.summary, locale === "es" ? "Paquete a la medida" : "Tailor-made package");
      }
      continue;
    }
    assert.equal(offer.pricing.model, source.basePrice.unit === "per_adult" ? "perPerson" : "perPackage");
    assert.equal(offer.pricing.primary, source.id === "journey" ? 7999 : source.basePrice.commercialStatus === "pending_confirmation" ? null : source.basePrice.value);
    assert.equal(offer.pricing.secondary, source.childPrice?.value ?? null);
    if (offer.pricing.model === "perPackage") {
      assert.equal(offer.pricing.includedPeople, confirmedPackageSizes[source.id]);
      assert.equal(offer.pricing.minimumPeople, source.group.minimumBookingPeople);
    }
  }
});

for (const locale of ["es", "en"]) {
  test(`${locale}: confirmed package sizes appear in the single price row and the booking note`, () => {
    const expectedNotes = locale === "es" ? {
      vip: "Incluye 4 pasajeros. ¿Tu grupo es mayor? Contáctanos para añadir pasajeros o acompañantes en tierra.",
      celebration: "Incluye 2 pasajeros. ¿Te acompañan más personas? Contáctanos para añadir lugares adicionales o acompañantes en tierra.",
      journey: "Incluye 2 pasajeros. ¿Tu grupo es mayor? Contáctanos para añadir lugares adicionales.",
    } : {
      vip: "Includes 4 passengers. Is your group larger? Contact us to add passengers or non-flying guests.",
      celebration: "Includes 2 passengers. Are more people joining you? Contact us to add seats or non-flying guests.",
      journey: "Includes 2 passengers. Is your group larger? Contact us to add seats.",
    };
    for (const [slug, count] of Object.entries(confirmedPackageSizes)) {
      const display = getPriceDisplay(NEW_PACKAGE_OFFERS[slug].pricing, locale);
      const guests = slug === "journey"
        ? (locale === "es" ? "pasajeros" : "passengers")
        : (locale === "es" ? "personas" : "guests");
      const expectedLabel = locale === "es"
        ? `Precio por paquete (incluye ${count} ${guests})`
        : `Price per package (includes ${count} ${guests})`;
      assert.equal(display.rows.length, 1, slug);
      assert.equal(display.rows[0].label, expectedLabel, slug);
      assert.equal(display.unitLabel, expectedLabel, slug);
      assert.equal(display.note, expectedNotes[slug === "private" ? "celebration" : slug], slug);
    }
  });

  test(`${locale}: a minimum does not become included passenger count`, () => {
    const display = getPriceDisplay({
      model: "perPackage", primary: 11999, secondary: null, includedPeople: null, minimumPeople: 2,
    }, locale);
    assert.equal(display.unitLabel, locale === "es" ? "Precio por paquete" : "Price per package");
    assert.match(display.note, locale === "es" ? /Mínimo 2 personas/ : /Minimum 2 guests/);
    assert.doesNotMatch(display.note, locale === "es" ? /Incluye 2/ : /Includes 2/);
  });

  test(`${locale}: Traveler shows the verified Peek package price`, () => {
    const display = getPriceDisplay(NEW_PACKAGE_OFFERS.journey.pricing, locale);
    assert.equal(display.rows.length, 1);
    assert.equal(display.rows[0].amount, 7999);
    assert.equal(display.headline, "$7,999 MXN");
    assert.match(display.summary, /\$7,999 MXN/);
    assert.doesNotMatch(JSON.stringify(display), /8,099|8099|Ask for pricing|Consultar precio|\$0/);
  });

  test(`${locale}: a child price is separate from an additional guest price`, () => {
    const person = getPriceDisplay(NEW_PACKAGE_OFFERS.transport.pricing, locale);
    assert.equal(person.rows[1].amount, 2850);
    assert.equal(person.rows[1].label, locale === "es" ? "Niños (4–12)" : "Children (4–12)");
    const couple = getPriceDisplay({ primary: 11500, secondary: 2600, model: "privateForTwo" }, locale);
    assert.equal(couple.rows[1].label, locale === "es" ? "Persona adicional" : "Additional guest");
  });
}

test("an unknown amount is different from zero and never leaks a secondary fare", () => {
  const missing = getPriceDisplay({ primary: null, secondary: 1999, model: "perPerson" }, "es");
  assert.deepEqual(missing.rows, []);
  const zero = getPriceDisplay({ primary: 0, secondary: 0, model: "perPerson" }, "es");
  assert.deepEqual(zero.rows.map((row) => row.amount), [0, 0]);
});

test("a quote-only service and a voucher do not invent child prices", () => {
  assert.deepEqual(getPriceDisplay(null, "es").rows, []);
  const voucher = getPriceDisplay({ primary: 2600, secondary: null, model: "voucher" }, "en");
  assert.equal(voucher.rows.length, 1);
  assert.equal(voucher.unitLabel, "Individual gift card");
});

const peekFlows = { classic: 'aDOeY', transport: 'OvVBY', vip: 'XWOzq', celebration: 'qjNAb', journey: 'D06ep', private: 'RdYP4' };
test('Each new package uses its own Peek flow from the supplied PDF', () => {
  const urls = new Set();
  for (const [slug, flow] of Object.entries(peekFlows)) {
    const expected = `https://book.peek.com/s/3ed46494-9c75-4a7a-b02c-e78f1decab9b/${flow}`;
    assert.equal(NEW_PACKAGE_OFFERS[slug].bookingUrl, expected, slug);
    urls.add(expected);
  }
  assert.equal(urls.size, 6);
  assert.equal(NEW_PACKAGE_OFFERS.charter.bookingUrl, null, 'No Charter flow was supplied');
});
