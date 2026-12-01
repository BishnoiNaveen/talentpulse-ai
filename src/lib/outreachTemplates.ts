import type { OutreachDraft } from '../types';

export function generateColdOutreach(params: {
  candidateName: string;
  candidateTitle: string;
  candidateExperienceSummary: string;
  targetCompany: string;
  targetRole: string;
  recipientName: string;
  recipientDesignation: string;
  keyMetricOrAchievement: string;
  framework: 'Direct Value Hook' | 'Problem-Solving / Telematics' | 'Concise InMail (<300 Chars)' | 'WhatsApp Quick Note';
}): OutreachDraft {
  const {
    candidateName,
    candidateTitle,
    candidateExperienceSummary,
    targetCompany,
    targetRole,
    recipientName,
    recipientDesignation,
    keyMetricOrAchievement,
    framework
  } = params;

  const cleanRecipient = recipientName?.trim() || 'Hiring Lead';

  if (framework === 'Concise InMail (<300 Chars)') {
    // LinkedIn connection invite note max is 300 chars. Ensure complete sentences under 295 chars.
    const trimmedMetric = keyMetricOrAchievement.length > 50 ? keyMetricOrAchievement.slice(0, 47) + '...' : keyMetricOrAchievement;
    let body = `Hi ${cleanRecipient}, saw ${targetCompany}'s ${targetRole} role. At KRONE, I build Python/SQL telemetry data pipelines (${trimmedMetric}). Open to connecting if reviewing profiles? Thanks! - ${candidateName}`;
    
    if (body.length > 295) {
      body = `Hi ${cleanRecipient}, saw ${targetCompany}'s ${targetRole} role. At KRONE, I build Python & SQL automation pipelines. Open to connecting if reviewing profiles? Thanks! - ${candidateName}`;
    }
    if (body.length > 295) {
      body = `Hi ${cleanRecipient}, saw ${targetCompany}'s ${targetRole} opening. I build Python/SQL pipelines. Would love to connect and share my resume. - ${candidateName}`;
    }

    return {
      id: Math.random().toString(36).substring(2, 9),
      type: 'LinkedIn Note',
      subject: `Connecting regarding ${targetRole}`,
      body,
      targetCompany,
      targetRole,
      recipientName: cleanRecipient,
      recipientDesignation,
      charCount: body.length,
      framework
    };
  }

  if (framework === 'WhatsApp Quick Note') {
    const body = `Hello ${cleanRecipient} sir/ma'am, I am ${candidateName}, working as ${candidateTitle}. I saw your recruitment post for the ${targetRole} opening at ${targetCompany}. I specialize in ${candidateExperienceSummary} and recently ${keyMetricOrAchievement}. Could you please share the direct email or assessment link to share my resume? Thank you, ${candidateName}.`;
    return {
      id: Math.random().toString(36).substring(2, 9),
      type: 'WhatsApp DM',
      subject: undefined,
      body,
      targetCompany,
      targetRole,
      recipientName: cleanRecipient,
      recipientDesignation,
      charCount: body.length,
      framework
    };
  }

  if (framework === 'Problem-Solving / Telematics') {
    const subject = `${candidateTitle} for ${targetCompany} - ${targetRole}`;
    const body = `Hi ${cleanRecipient},

I noticed ${targetCompany} is expanding its technical team for ${targetRole}. 

In my current work as ${candidateTitle}, I focus on ${candidateExperienceSummary}. Recently, I engineered automated pipelines that ${keyMetricOrAchievement}.

Given ${targetCompany}'s technical focus, I wanted to reach out directly rather than letting a generic portal application get buried. 

I have attached my single-column ATS resume. Are you available for a brief 10-minute introductory conversation this week?

Best regards,
${candidateName}
Phone: +91 9478334329
LinkedIn: linkedin.com/in/naveen-bishnoi-b1695430b/`;

    return {
      id: Math.random().toString(36).substring(2, 9),
      type: 'Cold Email',
      subject,
      body,
      targetCompany,
      targetRole,
      recipientName: cleanRecipient,
      recipientDesignation,
      charCount: body.length,
      framework
    };
  }

  // Default: Direct Value Hook
  const subject = `Application / Inquiry: ${targetRole} - ${candidateName}`;
  const body = `Dear ${cleanRecipient},

I recently reviewed the ${targetRole} vacancy at ${targetCompany} and wanted to reach out directly.

I am an engineer with hands-on production experience in ${candidateExperienceSummary}. A snapshot of what I bring:
• Technical Execution: Built and deployed data systems with direct API integrations.
• Real Impact: ${keyMetricOrAchievement}.
• Operational Readiness: Comfortable with immediate notice and production ownership.

I would welcome the opportunity to discuss how my background aligns with your team's immediate milestones. Please find my portfolio and resume linked below.

Thank you for your time and consideration.

Sincerely,
${candidateName}
Email: 0029bishnoinaveen@gmail.com
Phone: +91 9478334329`;

  return {
    id: Math.random().toString(36).substring(2, 9),
    type: 'Cold Email',
    subject,
    body,
    targetCompany,
    targetRole,
    recipientName: cleanRecipient,
    recipientDesignation,
    charCount: body.length,
    framework
  };
}
