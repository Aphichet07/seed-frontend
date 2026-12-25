import type { SupportedLocale } from "@/types/shared";

export type IpRiskSeverity = "high" | "medium" | "low";

export interface IpRiskFinding {
  id: string;
  severity: IpRiskSeverity;
  title: string;
  matchedHint: string;
  suggestion: string;
}

export interface IpRiskAnalysisResult {
  riskLevel: "safe" | IpRiskSeverity;
  findings: IpRiskFinding[];
  /** Safe, IP-protected rewrite suggested by AI when risks are detected */
  rewrittenSafeText: string | null;
}

interface RiskRule {
  id: string;
  severity: IpRiskSeverity;
  pattern: RegExp;
  copy: {
    en: { title: string; suggestion: string };
    th: { title: string; suggestion: string };
  };
}

const IP_RISK_RULES: RiskRule[] = [
  {
    id: "credentials-secret",
    severity: "high",
    pattern:
      /(sk-[a-zA-Z0-9]{10,}|api[_ -]?key|secret[_ -]?key|access[_ -]?token|password\s*[:=]|mongodb\+srv:\/\/|\.env\b|รหัสผ่าน|คีย์ลับ)/i,
    copy: {
      en: {
        title: "Possible API key, token, or private credential detected",
        suggestion:
          "Remove all API keys, tokens, passwords, or database URLs before publishing. Never expose private credentials in project descriptions.",
      },
      th: {
        title: "พบข้อความที่คล้าย API Key, Token หรือรหัสผ่านส่วนตัว",
        suggestion:
          "ควรลบ API Key, Token, รหัสผ่าน หรือลิงก์ฐานข้อมูลออกทันที เพื่อป้องกันการถูกนำไปใช้งานโดยไม่ได้รับอนุญาต",
      },
    },
  },
  {
    id: "proprietary-formula",
    severity: "medium",
    pattern:
      /(สูตรลับ|สมการเฉพาะ|อัลกอริทึมลับ|ความลับ|น้ำหนักโมเดล|ชุดข้อมูลลับ|สิทธิบัตร|patent pending|proprietary algorithm|secret formula|exact weights|raw dataset|source code ลับ|architecture blueprint|\bsecret\b|\bconfidential\b)/i,
    copy: {
      en: {
        title: "Core IP / proprietary formula details may be over-exposed",
        suggestion:
          "Describe the problem solved and measurable outcomes instead of revealing exact formulas, proprietary model weights, or unpatented technical blueprints.",
      },
      th: {
        title: "อาจมีการเปิดเผยสูตร อัลกอริทึม หรือโครงสร้างลับมากเกินไป",
        suggestion:
          "แนะนำให้อธิบายเฉพาะปัญหาที่แก้และผลลัพธ์ที่ได้ แทนการเปิดเผยสูตรเฉพาะ อัลกอริทึมหลัก หรือรายละเอียดที่อยู่ระหว่างยื่นสิทธิบัตร",
      },
    },
  },
  {
    id: "unprotected-source",
    severity: "low",
    pattern:
      /(drive\.google\.com\/|docs\.google\.com\/|notion\.so\/|dropbox\.com\/)/i,
    copy: {
      en: {
        title: "External cloud drive or editable document link found",
        suggestion:
          "Verify that shared Drive/Notion links are set to View-Only and do not expose raw working files or confidential research notes.",
      },
      th: {
        title: "พบลิงก์ไฟล์บน Cloud Drive หรือเอกสารภายนอก",
        suggestion:
          "ตรวจสอบสิทธิ์การแชร์ให้เป็น View-Only และหลีกเลี่ยงการแชร์โฟลเดอร์ไฟล์ต้นฉบับหรือบันทึกงานวิจัยที่ยังไม่พร้อมเปิดเผย",
      },
    },
  },
  {
    id: "personal-contact-pii",
    severity: "medium",
    pattern:
      /(\b0[689]\d[- ]?\d{3}[- ]?\d{4}\b|line\s*id\s*[:@]|\b[a-zA-Z0-9._%+-]+@(?:gmail|hotmail|outlook|yahoo)\.com\b|เบอร์โทร|ไอดีไลน์)/i,
    copy: {
      en: {
        title: "Personal contact information (phone, LINE ID, or email) detected",
        suggestion:
          "Avoid posting personal phone numbers or private emails in public descriptions. Supporters can contact your team through SEEDS verified channels.",
      },
      th: {
        title: "พบข้อมูลติดต่อส่วนตัว (เบอร์โทร, LINE ID หรืออีเมลส่วนตัว)",
        suggestion:
          "หลีกเลี่ยงการใส่เบอร์โทรหรืออีเมลส่วนตัวลงในรายละเอียดโปรเจกต์ แนะนำให้ใช้ช่องทางติดต่อผ่านระบบ SEEDS เพื่อความปลอดภัย",
      },
    },
  },
];

/**
 * Generates a clean, IP-safe mock rewrite of the user's description by
 * redacting exposed secrets/PII and softening proprietary-IP phrases into
 * high-level outcome phrasing.
 */
function buildMockSafeRewrite(
  plainText: string,
  locale: SupportedLocale
): string {
  let safe = plainText;

  // 1. Remove exposed API keys, tokens, passwords, and DB connection strings
  safe = safe
    .replace(
      /(?:api[_ -]?key|secret[_ -]?key|access[_ -]?token|password|รหัสผ่าน|คีย์ลับ)\s*[:=]?\s*[a-zA-Z0-9._:/@+-]{4,}/gi,
      ""
    )
    .replace(/sk-[a-zA-Z0-9]{8,}/g, "")
    .replace(/mongodb\+srv:\/\/\S+/gi, "")
    .replace(/\.env\b/gi, "");

  // 2. Remove personal phone numbers, LINE IDs, and personal email addresses
  safe = safe
    .replace(/\b0[689]\d[- ]?\d{3}[- ]?\d{4}\b/g, "")
    .replace(/(?:line\s*id|ไอดีไลน์)\s*[:@]?\s*\S+/gi, "")
    .replace(
      /\b[a-zA-Z0-9._%+-]+@(?:gmail|hotmail|outlook|yahoo)\.com\b/gi,
      ""
    );

  // 3. Soften proprietary formula / secret algorithm wording into safe outcome phrasing
  if (locale === "TH") {
    safe = safe
      .replace(/สูตรลับ|สมการเฉพาะ/g, "แนวทางการคำนวณที่ทีมพัฒนาขึ้นเฉพาะ")
      .replace(/อัลกอริทึมลับ|โมเดลลับ/g, "ระบบวิเคราะห์อัจฉริยะของทีม")
      .replace(/ชุดข้อมูลลับ|น้ำหนักโมเดล/g, "ข้อมูลและโมเดลที่ผ่านการทดสอบโดยทีม")
      .replace(/source code ลับ/gi, "ระบบซอฟต์แวร์ต้นแบบ");
  } else {
    safe = safe
      .replace(
        /secret formula|proprietary algorithm|exact weights|raw dataset|architecture blueprint/gi,
        "proprietary workflow developed by our team"
      );
  }

  // 4. Remove external drive/editable links
  safe = safe.replace(
    /https?:\/\/(?:drive\.google\.com|docs\.google\.com|notion\.so|dropbox\.com)\S*/gi,
    ""
  );

  // Clean up leftover punctuation / extra whitespace
  safe = safe
    .replace(/\s*(?:และ|and)\s*(?=[.,]|$)/gi, "")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+([.,!?])/g, "$1")
    .trim();

  if (!safe || safe.length < 10) {
    return locale === "TH"
      ? "โปรเจกต์นี้พัฒนาขึ้นเพื่อแก้ปัญหาให้ผู้ใช้งานจริง โดยมุ่งเน้นที่ประสิทธิภาพ ความแม่นยำ และผลลัพธ์ที่วัดผลได้ (รายละเอียดเชิงเทคนิคและข้อมูลลับถูกสงวนไว้เพื่อปกป้องสิทธิ์ของทีมพัฒนา)"
      : "This project addresses a real-world problem with a focus on measurable outcomes and usability. Core implementation details and credentials are kept private to protect the student team's intellectual property.";
  }

  return safe;
}

/**
 * Mock AI IP-Protection Risk Analyzer.
 * Used by `aiIpGuardService` when `USE_MOCK_DATA === true`.
 */
export function analyzeIpProtectionRisks(
  plainText: string,
  locale: SupportedLocale
): IpRiskAnalysisResult {
  const trimmed = plainText.trim();
  if (!trimmed) {
    return { riskLevel: "safe", findings: [], rewrittenSafeText: null };
  }

  const findings: IpRiskFinding[] = [];

  for (const rule of IP_RISK_RULES) {
    const match = trimmed.match(rule.pattern);
    if (match) {
      const langCopy = locale === "TH" ? rule.copy.th : rule.copy.en;
      findings.push({
        id: rule.id,
        severity: rule.severity,
        title: langCopy.title,
        matchedHint: match[0],
        suggestion: langCopy.suggestion,
      });
    }
  }

  // Additional heuristic: very detailed long technical text without mentioning IP/outcome
  if (findings.length === 0 && trimmed.length >= 650) {
    findings.push({
      id: "long-detail-reminder",
      severity: "low",
      title:
        locale === "TH"
          ? "รายละเอียดค่อนข้างยาว — ตรวจสอบข้อมูลเชิงลึกก่อนเผยแพร่"
          : "Detailed write-up — quick IP privacy check recommended",
      matchedHint: `${trimmed.length} chars`,
      suggestion:
        locale === "TH"
          ? "ตรวจสอบให้แน่ใจว่าได้แยกส่วนแนวคิดหลัก (How-to เชิงลึก) ออกจากคำอธิบายภาพรวมแล้ว เพื่อป้องกันการคัดลอกไอเดีย"
          : "Double-check that step-by-step trade secrets or raw implementation logic are kept private while keeping the value proposition clear.",
    });
  }

  let riskLevel: IpRiskAnalysisResult["riskLevel"] = "safe";
  if (findings.some((f) => f.severity === "high")) {
    riskLevel = "high";
  } else if (findings.some((f) => f.severity === "medium")) {
    riskLevel = "medium";
  } else if (findings.some((f) => f.severity === "low")) {
    riskLevel = "low";
  }

  return {
    riskLevel,
    findings,
    rewrittenSafeText:
      findings.length > 0 ? buildMockSafeRewrite(trimmed, locale) : null,
  };
}
