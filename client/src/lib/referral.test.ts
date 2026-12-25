import { describe, expect, it } from "vitest";
import {
  buildReferralFromExtraction,
  composeMessages,
  computeMetrics,
  extractReferral,
  findSlot,
  SCENARIOS,
  seedReferrals,
} from "./referral";

describe("ReferralLoop demo agent", () => {
  it("extracts the high-risk pregnancy referral and routes it urgently", () => {
    const extracted = extractReferral(SCENARIOS[0].text);
    expect(extracted.name).toBe("Sushma Devi");
    expect(extracted.age).toBe("28");
    expect(extracted.language).toBe("Kannada");
    expect(extracted.specialty).toBe("Obstetrics & Gynecology");
    expect(extracted.urgency).toBe("urgent");
    expect(extracted.hb).toBe("7.8");
    expect(extracted.missing).toEqual([]);
  });

  it("holds a diabetic-foot referral until HbA1c and creatinine arrive", () => {
    const extracted = extractReferral(SCENARIOS[1].text);
    expect(extracted.specialty).toBe("General Surgery");
    expect(extracted.missing).toEqual(["HbA1c", "Creatinine"]);
    const referral = buildReferralFromExtraction(extracted, "Test");
    expect(referral.status).toBe("needs_info");
  });

  it("books an urgent slot inside the 48-hour window", () => {
    const extracted = extractReferral(SCENARIOS[0].text);
    const slot = findSlot(extracted);
    expect(slot.daysOut).toBe(2);
    expect(slot.hospital).toContain("District Hospital");
    expect(slot.specialty).toBe("Obstetrics & Gynecology");
  });

  it("composes both Kannada and English patient messages", () => {
    const extracted = extractReferral(SCENARIOS[0].text);
    const messages = composeMessages(extracted, findSlot(extracted));
    expect(messages.kannada).toContain("ಸುಷ್ಮಾ");
    expect(messages.kannada).toContain("District Hospital");
    expect(messages.english).toContain("Sushma Devi");
    expect(messages.english).toContain("not a diagnosis");
  });

  it("computes closure and no-show metrics from the seeded pilot data", () => {
    const metrics = computeMetrics(seedReferrals());
    expect(metrics.total).toBe(5);
    expect(metrics.arrived).toBe(2);
    expect(metrics.escalated).toBe(1);
    expect(metrics.closureRate).toBe(40);
    expect(metrics.noShowRate).toBe(20);
  });
});
