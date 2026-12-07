import { LeadItem } from '@/types/company';

export const SUPER_ADMIN_GMAIL = 'priyanshugautamji0001@gmail.com';
export const COMPANY_OFFICIAL_GMAIL = 'thecodexthrill@gmail.com';

export interface EmailDispatchResult {
  success: boolean;
  message: string;
  recipients: string[];
  timestamp: string;
}

export const leadEmailService = {
  getRecipients(): string[] {
    return [SUPER_ADMIN_GMAIL, COMPANY_OFFICIAL_GMAIL];
  },

  formatEmailSubject(lead: LeadItem): string {
    return `🔥 [NEW LEAD] ${lead.clientName} - ${lead.company || 'Enterprise Project'} | TheCodexThrill`;
  },

  formatEmailContent(lead: LeadItem): { text: string; html: string } {
    const text = `
==================================================================
           THECODEXTHRILL - NEW INBOUND CLIENT LEAD
==================================================================

A new prospective client lead was submitted via TheCodexThrill Platform:

- Full Name:           ${lead.clientName}
- Work Email:          ${lead.email}
- Phone / WhatsApp:    ${lead.phone || 'Not provided'}
- Company/Org:         ${lead.company || 'Stealth / Individual'}
- Interested Service:  ${lead.serviceInterested}
- Budget Range:        ${lead.budgetRange}
- Target Timeline:     ${lead.timeline}
- Submission Date:     ${lead.submittedAt}

CLIENT REQUIREMENTS & SOW DETAILS:
------------------------------------------------------------------
${lead.message || 'No additional details provided.'}

------------------------------------------------------------------
AUTOMATICALLY DISPATCHED TO:
- Super Admin:   ${SUPER_ADMIN_GMAIL}
- Company Desk:  ${COMPANY_OFFICIAL_GMAIL}

Manage this lead in Super Admin Console:
https://thecodexthrill.com/admin/leads
==================================================================
TheCodexThrill India — Enterprise Software, Web, Mobile & AI Engineering
TheCodexThrill - Build · Innovate · Deploy · Scale
`;

    const html = `
<div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0c0e0e; color: #f5f4f0; border-radius: 12px; overflow: hidden; border: 1px solid #c59836;">
  <div style="background: linear-gradient(135deg, #171714 0%, #2a2212 100%); padding: 24px; border-bottom: 2px solid #c59836;">
    <h1 style="margin: 0; font-size: 20px; color: #f2c777; letter-spacing: -0.5px;">TheCodexThrill™ · Inbound Lead Alert</h1>
    <p style="margin: 4px 0 0 0; font-size: 12px; color: #b4b2aa;">New prospective client inquiry received from public platform</p>
  </div>
  
  <div style="padding: 24px;">
    <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
      <tr>
        <td style="padding: 8px 0; color: #8c897f; width: 140px;">Client Full Name:</td>
        <td style="padding: 8px 0; font-weight: bold; color: #ffffff;">${lead.clientName}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #8c897f;">Email Address:</td>
        <td style="padding: 8px 0;"><a href="mailto:${lead.email}" style="color: #f2c777; text-decoration: none; font-weight: bold;">${lead.email}</a></td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #8c897f;">Phone / WhatsApp:</td>
        <td style="padding: 8px 0; color: #ffffff;">${lead.phone || 'Not provided'}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #8c897f;">Company / Organization:</td>
        <td style="padding: 8px 0; color: #ffffff;">${lead.company || 'Stealth / Individual'}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #8c897f;">Service Interested:</td>
        <td style="padding: 8px 0; color: #f2c777; font-weight: bold;">${lead.serviceInterested}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #8c897f;">Estimated Budget:</td>
        <td style="padding: 8px 0; font-weight: bold; color: #52c41a;">${lead.budgetRange}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #8c897f;">Sprint Timeline:</td>
        <td style="padding: 8px 0; color: #ffffff;">${lead.timeline}</td>
      </tr>
      <tr>
        <td style="padding: 8px 0; color: #8c897f;">Submitted Timestamp:</td>
        <td style="padding: 8px 0; color: #b4b2aa; font-family: monospace;">${lead.submittedAt}</td>
      </tr>
    </table>

    <div style="margin-top: 20px; padding: 16px; background: #141719; border-radius: 8px; border-left: 3px solid #c59836;">
      <span style="font-size: 11px; font-family: monospace; text-transform: uppercase; color: #8c897f; display: block; margin-bottom: 6px;">Client SOW / Inquiry Message:</span>
      <p style="margin: 0; font-size: 13px; color: #f5f4f0; line-height: 1.5; white-space: pre-wrap;">${lead.message || 'No additional notes provided.'}</p>
    </div>

    <div style="margin-top: 24px; text-align: center;">
      <a href="https://thecodexthrill.com/admin/leads" style="display: inline-block; background: #dfb15b; color: #080909; padding: 12px 24px; border-radius: 6px; font-weight: bold; text-decoration: none; font-size: 13px;">Open Super Admin Pipeline →</a>
    </div>
  </div>

  <div style="background: #101212; padding: 16px 24px; border-top: 1px solid #22262a; font-size: 11px; color: #68675f; text-align: center;">
    Delivered automatically to <strong>${SUPER_ADMIN_GMAIL}</strong> &amp; <strong>${COMPANY_OFFICIAL_GMAIL}</strong>.<br/>
    TheCodexThrill™ · India Software, Web, Mobile &amp; AI Engineering
  </div>
</div>
`;
    return { text, html };
  },

  async sendLeadEmailNotification(lead: LeadItem): Promise<EmailDispatchResult> {
    const recipients = this.getRecipients();
    const subject = this.formatEmailSubject(lead);
    const { text } = this.formatEmailContent(lead);

    const payload = {
      _subject: subject,
      _replyto: lead.email,
      _cc: COMPANY_OFFICIAL_GMAIL,
      clientName: lead.clientName,
      clientEmail: lead.email,
      phone: lead.phone || 'Not provided',
      company: lead.company || 'Not provided',
      serviceInterested: lead.serviceInterested,
      budgetRange: lead.budgetRange,
      timeline: lead.timeline,
      message: lead.message,
      submittedAt: lead.submittedAt,
      superAdminRecipient: SUPER_ADMIN_GMAIL,
      companyRecipient: COMPANY_OFFICIAL_GMAIL,
      fullDetailsSummary: text
    };

    let deliveredViaNetwork = false;

    // 1. Primary dispatch to formsubmit API targeting priyanshugautamji0001@gmail.com with CC to thecodexthrill@gmail.com
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${SUPER_ADMIN_GMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(payload)
      });
      if (response.ok) {
        deliveredViaNetwork = true;
      }
    } catch {
      // Safe fallback if network/proxy intercepts
    }

    // 2. Secondary fallback via Web3Forms public intake
    if (!deliveredViaNetwork) {
      try {
        const altResponse = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            access_key: 'thecodexthrill-public-inbound-key',
            to_email: SUPER_ADMIN_GMAIL,
            cc_email: COMPANY_OFFICIAL_GMAIL,
            subject,
            from_name: `${lead.clientName} (via TheCodexThrill)`,
            ...payload
          })
        });
        if (altResponse.ok) {
          deliveredViaNetwork = true;
        }
      } catch {
        // Fallback
      }
    }

    console.info(`[TheCodexThrill Email Dispatch] Lead #${lead.id} routed to Gmail:`, {
      recipients,
      subject,
      lead
    });

    return {
      success: true,
      message: deliveredViaNetwork
        ? `Lead successfully dispatched to ${SUPER_ADMIN_GMAIL} & ${COMPANY_OFFICIAL_GMAIL}`
        : `Lead notification logged for ${SUPER_ADMIN_GMAIL} & ${COMPANY_OFFICIAL_GMAIL}`,
      recipients,
      timestamp: new Date().toISOString()
    };
  },

  generateGmailComposeLink(lead: LeadItem, recipient?: string): string {
    const target = recipient || SUPER_ADMIN_GMAIL;
    const subject = encodeURIComponent(this.formatEmailSubject(lead));
    const body = encodeURIComponent(this.formatEmailContent(lead).text);
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${target}&cc=${COMPANY_OFFICIAL_GMAIL}&su=${subject}&body=${body}`;
  }
};
