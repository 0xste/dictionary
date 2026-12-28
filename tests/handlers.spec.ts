import { describe, expect, it } from "vitest";
import getChains from "../modules/handlers/get_chains";
import getCountryCodes from "../modules/handlers/get_countrycodes";
import postSanctions from "../modules/handlers/post_sanctions";
import { chains } from "../modules/data/chains";
import { sanctions } from "../modules/data/sanctions";

const context = { requestId: "test" } as any;
const request = (query = {}, params = {}) =>
  ({ query, params, url: "https://example.test/", headers: new Headers() }) as any;

describe("chains", () => {
  it("finds a chain by id, ignoring case", async () => {
    const res = await getChains(request({ id: chains[0].chain_id.toUpperCase() }), context);
    expect(res.data).toHaveLength(1);
    expect(res.data[0].chain_id).toBe(chains[0].chain_id);
  });

  it("paginates", async () => {
    const res = await getChains(request({ page_number: "2", page_size: "2" }), context);
    expect(res.data).toEqual(chains.slice(2, 4));
    expect(res.pagination.total_items).toBe(chains.length);
  });
});

describe("country codes", () => {
  it.each([
    [{ alpha2_code: "gb" }],
    [{ alpha3_code: "GBR" }],
    [{ numeric_code: "826" }],
  ])("finds the United Kingdom by %o", async (query) => {
    const res = await getCountryCodes(request(query), context);
    expect(res.data.map((c) => c.alpha2_code)).toEqual(["GB"]);
  });

  it("returns nothing for an unknown code", async () => {
    const res = await getCountryCodes(request({ alpha2_code: "zz" }), context);
    expect(res.data).toEqual([]);
  });
});

describe("sanctions", () => {
  it("finds a listed address exactly as stored", async () => {
    const listed = sanctions[0].address;
    const res = await postSanctions(request({}, { address: listed }), context);
    expect(res).toMatchObject({ address: listed });
  });

  it("ignores capital letters", async () => {
    const listed = sanctions.find((s) => s.address.startsWith("0x") && s.address !== s.address.toLowerCase())!.address;
    for (const address of [listed.toLowerCase(), listed.toUpperCase()]) {
      const res = await postSanctions(request({}, { address }), context);
      expect(res).toMatchObject({ address: listed });
    }
  });

  it("answers 404 for an address that is not listed", async () => {
    const res = (await postSanctions(request({}, { address: "nope" }), context)) as Response;
    expect(res.status).toBe(404);
  });
});
