import React from 'react';
import { siteContent } from './siteContent';
import { legalNav, legalPaths } from './legalNav';

const { brand } = siteContent;
const LAST_UPDATED = 'December 10, 2026';

function ContactDetails() {
  return (
    <div className="rounded-xl border border-[rgba(34,211,238,0.22)] bg-white/[0.03] p-5">
      <p className="font-heading text-sm font-semibold text-[#F8FAFC]">
        Taha Acts
      </p>
      <p className="mt-1">Lahore, Pakistan</p>
      <p>
        Email:{' '}
        <a href={`mailto:${brand.email}`}>{brand.email}</a>
      </p>
      <p>
        Phone / WhatsApp:{' '}
        <a href={`tel:${brand.phone}`}>{brand.phone}</a>
      </p>
    </div>
  );
}

const privacy = {
  key: 'privacy',
  path: legalPaths.privacy,
  eyebrow: 'LEGAL \u00B7 PRIVACY',
  title: 'Privacy Policy',
  intro:
    'This Privacy Policy explains how Taha Acts collects, uses, and shares personal information when you visit our website, contact us, or use our services. It also explains the choices and rights you have.',
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: 'who-we-are',
      title: '1. Who we are',
      content: (
        <>
          <p>
            Taha Acts (&quot;Taha Acts&quot;, &quot;we&quot;, &quot;us&quot;,
            &quot;our&quot;) is a web design, branding, and social media
            management studio based in Lahore, Pakistan. We are responsible for
            the personal information collected through this website and in the
            course of providing our services.
          </p>
          <p>
            We do not take online payments through this website. If you become a
            client, we will send an invoice personally after a consultation and
            collect only the billing information needed to confirm payment and
            keep records.
          </p>
        </>
      ),
    },
    {
      id: 'information-we-collect',
      title: '2. Information we collect',
      content: (
        <>
          <p>We collect the following categories of information:</p>
          <ul>
            <li>
              <strong>Information you give us.</strong> Your name, email
              address, phone or WhatsApp number, business name, package
              interest, project details, messages, and any content, files, or
              account access you share with us.
            </li>
            <li>
              <strong>Payment and billing information.</strong> We collect
              billing details needed to issue invoices and confirm payment, such
              as your name, email address, business name, country, selected
              package, invoice reference, and payment status. If a third-party
              payment method is used for a specific invoice, that provider
              handles payment credentials under its own terms; we do not store
              full card numbers.
            </li>
            <li>
              <strong>Information collected automatically.</strong> When you
              visit the website, our hosting provider may log technical
              information such as your IP address, browser type, device type,
              pages viewed, approximate location, and referring URL.
            </li>
            <li>
              <strong>Cookies and similar technologies.</strong> We use
              essential local storage needed for the website to work and to
              remember your cookie choice. We do not currently use advertising or
              third-party analytics cookies on this website. If we introduce
              them, we will update this policy and ask for consent where
              required. You can control cookies through your browser settings,
              and you can read more in our <a href="/cookie-policy">Cookie Policy</a>.
            </li>
            <li>
              <strong>Information from third parties.</strong> We may receive
              information from payment or invoicing providers about a payment,
              and from social media or advertising platforms when we manage
              accounts or campaigns for you.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'how-we-use-information',
      title: '3. How we use information',
      content: (
        <>
          <p>We use personal information to:</p>
          <ul>
            <li>respond to enquiries and provide quotes;</li>
            <li>
              deliver and manage our services, including onboarding, website
              and brand builds, social media content, and support;
            </li>
            <li>issue invoices, confirm payments, and manage subscriptions;</li>
            <li>communicate about your project, billing, and service updates;</li>
            <li>improve our website, services, and customer experience;</li>
            <li>protect our services, prevent fraud and abuse, and maintain security;</li>
            <li>comply with legal, tax, and accounting obligations; and</li>
            <li>
              send marketing messages where permitted, which you can opt out of
              at any time.
            </li>
          </ul>
          <p>
            We do not sell your personal information. We do not use your
            information for automated decision-making that produces legal or
            similarly significant effects.
          </p>
        </>
      ),
    },
    {
      id: 'legal-bases',
      title: '4. Legal bases for processing',
      content: (
        <>
          <p>
            If you are in the European Economic Area, the United Kingdom, or a
            similar jurisdiction, we rely on the following legal bases:
          </p>
          <ul>
            <li>
              <strong>Contract.</strong> To provide the services you request and
              manage your subscription.
            </li>
            <li>
              <strong>Legitimate interests.</strong> To improve our services,
              secure our website, communicate with you, and run our business,
              balanced against your rights.
            </li>
            <li>
              <strong>Consent.</strong> For marketing communications and any
              non-essential cookies where consent is required.
            </li>
            <li>
              <strong>Legal obligation.</strong> To keep records and comply with
              applicable law.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'payments-billing',
      title: '5. Payments and billing',
      content: (
        <>
          <p>
            We do not take online payments through this website. After a
            consultation, we send an invoice personally with the agreed scope,
            amount, and payment instructions. We use billing information only to
            manage invoices, confirm payment, deliver services, provide support,
            and meet accounting obligations.
          </p>
          <p>
            If a third-party payment processor is used for a specific invoice,
            that provider will process your payment details under its own
            privacy and security terms. We only receive the information needed
            to confirm payment and maintain records.
          </p>
        </>
      ),
    },
    {
      id: 'sharing',
      title: '6. When we share information',
      content: (
        <>
          <p>We share personal information only as needed with:</p>
          <ul>
            <li>payment, invoicing, or fraud-prevention providers when used for an invoice;</li>
            <li>
              hosting, storage, and content delivery providers, including AWS
              Amplify or Cloudflare;
            </li>
            <li>
              Discord, our team messaging platform, which receives and stores
              the details you submit through the website enquiry form;
            </li>
            <li>email and communication providers;</li>
            <li>
              social media and advertising platforms such as Meta, Google,
              TikTok, and LinkedIn when managing your accounts or campaigns;
            </li>
            <li>
              trusted contractors or freelancers who help us deliver services,
              under confidentiality obligations;
            </li>
            <li>professional advisers such as accountants and lawyers;</li>
            <li>
              authorities, courts, or other parties where required by law or to
              protect our rights, users, or services; and
            </li>
            <li>
              a successor or buyer in connection with a merger, acquisition, or
              sale of assets.
            </li>
          </ul>
          <p>
            We require service providers to protect personal information and to
            use it only for the purposes we specify.
          </p>
        </>
      ),
    },
    {
      id: 'international-transfers',
      title: '7. International transfers',
      content: (
        <p>
          We are based in Pakistan, and our service providers may process
          information in other countries, including the United States, the
          United Kingdom, and the European Union. Where required, we use
          appropriate safeguards such as standard contractual clauses or
          equivalent protections for international transfers.
        </p>
      ),
    },
    {
      id: 'retention',
      title: '8. How long we keep information',
      content: (
        <>
          <p>We keep personal information only as long as needed:</p>
          <ul>
            <li>
              <strong>Enquiries that do not become projects:</strong> up to 24
              months after our last contact.
            </li>
            <li>
              <strong>Client and project records:</strong> for the duration of
              the relationship and up to 6 years afterwards for tax, accounting,
              and legal purposes.
            </li>
            <li>
              <strong>Billing and tax records:</strong> as required by
              applicable law.
            </li>
            <li>
              <strong>Marketing preferences:</strong> until you opt out, plus a
              short period to honour your request.
            </li>
            <li>
              <strong>Server logs:</strong> typically up to 12 months, unless a
              longer period is needed for security or legal reasons.
            </li>
          </ul>
          <p>
            When a project ends, we will return or delete client content on
            request, subject to legal retention requirements and routine backup
            cycles.
          </p>
        </>
      ),
    },
    {
      id: 'security',
      title: '9. Security',
      content: (
        <p>
          We use reasonable technical and organisational measures to protect
          personal information against loss, misuse, and unauthorised access.
          However, no method of transmission or storage over the internet is
          completely secure. If a breach affects your personal information, we
          will notify you and the relevant authorities where required by law.
        </p>
      ),
    },
    {
      id: 'your-rights',
      title: '10. Your rights',
      content: (
        <>
          <p>
            Depending on where you live, you may have the right to access,
            correct, delete, restrict, or object to the processing of your
            personal information, to receive a portable copy, or to withdraw
            consent. You also have the right not to be discriminated against for
            exercising these rights.
          </p>
          <p>
            To make a request, contact us at{' '}
            <a href={`mailto:${brand.email}`}>{brand.email}</a>. We may need to
            verify your identity before responding. We will respond within the
            period required by applicable law. If you are not satisfied with our
            response, you may complain to your local data protection authority.
          </p>
          <p>
            For information held by a third-party payment provider in connection
            with an invoice, please contact that provider directly using the
            details in their privacy policy.
          </p>
        </>
      ),
    },
    {
      id: 'cookies',
      title: '11. Cookies and your choices',
      content: (
        <>
          <p>
            Essential local storage is used to keep the website working and
            remember your cookie choice. We do not currently use advertising or
            third-party analytics cookies on this website. If we add them, we
            will update this policy and ask for consent where required.
          </p>
          <p>
            You can block or delete cookies and local storage through your
            browser settings. Blocking essential storage may prevent some site
            preferences from working. See our <a href="/cookie-policy">Cookie Policy</a> for details.
          </p>
        </>
      ),
    },
    {
      id: 'children',
      title: '12. Children',
      content: (
        <p>
          Our website and services are intended for businesses and adults. They
          are not directed to children under 16, and we do not knowingly collect
          personal information from children. If you believe a child has
          provided us with personal information, please contact us and we will
          delete it.
        </p>
      ),
    },
    {
      id: 'third-party-links',
      title: '13. Third-party links and services',
      content: (
        <p>
          Our website may link to third-party websites or use third-party
          services, such as social media platforms, hosting providers, and any
          payment provider used for a specific invoice. We are not responsible
          for their privacy practices. Please review their privacy policies
          before providing personal information.
        </p>
      ),
    },
    {
      id: 'changes',
      title: '14. Changes to this policy',
      content: (
        <p>
          We may update this Privacy Policy from time to time. We will post the
          revised version on this page and update the &quot;Last updated&quot;
          date. If a change is material, we will provide additional notice by
          email or on the website where appropriate.
        </p>
      ),
    },
    {
      id: 'contact',
      title: '15. Contact us',
      content: (
        <>
          <p>
            If you have questions about this Privacy Policy or how we handle
            personal information, contact us:
          </p>
          <ContactDetails />
        </>
      ),
    },
  ],
};

const refund = {
  key: 'refund',
  path: legalPaths.refund,
  eyebrow: 'LEGAL \u00B7 BILLING',
  title: 'Refund Policy',
  intro:
    'This Refund Policy explains when you can cancel a plan or request a refund for Taha Acts services. It should be read together with our Terms of Service. Invoices are issued by Taha Acts and approved refunds are issued by Taha Acts using the original payment method where possible.',
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: 'guarantee',
      title: '1. 14-day money-back guarantee',
      content: (
        <>
          <p>
            If you are a first-time client, you may request a full refund of
            your first payment and any setup fee within <strong>14 days</strong>{' '}
            of the initial payment. We will cancel the plan and refund the
            amount paid, less any non-refundable third-party costs we have
            already paid on your behalf with your authorisation, such as domain
            registration, licences, or advertising spend.
          </p>
          <p>
            The guarantee applies provided you have not breached our Terms of
            Service or misused the services. It does not apply to renewals or to
            additional one-off work you have already approved and received.
          </p>
        </>
      ),
    },
    {
      id: 'monthly-plans',
      title: '2. Monthly plans',
      content: (
        <>
          <p>
            After the 14-day guarantee period, monthly fees are non-refundable
            for the billing period in which you cancel. You will continue to
            receive the services until the end of that period.
          </p>
          <p>
            Every plan has a 6-month minimum term. Because that term covers your
            setup, brand build, and reserved capacity, fees for the remainder of
            the minimum term remain due if you cancel early, and are not
            refundable except where required by law or under Section 1.
          </p>
          <p>
            After the minimum term, you can cancel at any time with 30 days&apos;
            written notice. Cancellation stops future billing but does not refund
            fees already paid.
          </p>
        </>
      ),
    },
    {
      id: 'six-month-plans',
      title: '3. 6-month commitment',
      content: (
        <>
          <p>
            A 6-month commitment includes setup as stated on the package. If you
            cancel after the 14-day guarantee period but before the 6-month term
            ends, fees for the remainder of the committed term remain due because
            setup and reserved capacity were provided up front. We may, at our
            discretion, credit unused whole months on a future service, less the
            standard setup fee and any third-party costs already incurred.
          </p>
          <p>
            After the 6-month commitment ends, the plan continues month-to-month
            and Section 2 applies.
          </p>
        </>
      ),
    },
    {
      id: 'setup-custom',
      title: '4. Setup fees, custom work, and add-ons',
      content: (
        <ul>
          <li>
            <strong>Setup fees.</strong> Setup fees cover onboarding, strategy,
            brand development, and website build. They are non-refundable after
            the 14-day guarantee period or once the website or brand assets have
            been delivered, whichever is earlier, except where we fail to
            deliver the agreed work.
          </li>
          <li>
            <strong>Custom and Enterprise projects.</strong> Deposits are
            non-refundable once work has begun. Payments for completed
            milestones are non-refundable. Unused prepaid work may be refunded
            at our discretion, less work already performed and costs incurred.
          </li>
          <li>
            <strong>Add-ons and one-off work.</strong> Add-ons such as extra
            reels, landing pages, or automations are non-refundable once work has
            started or the deliverable has been provided.
          </li>
        </ul>
      ),
    },
    {
      id: 'service-failure',
      title: '5. If a service is not delivered as agreed',
      content: (
        <>
          <p>
            We aim to provide every service with reasonable skill and care. If
            we fail to deliver a service as agreed, please tell us. We will
            investigate and, where appropriate, redo the work at no extra cost or
            refund the affected period.
          </p>
          <p>
            If we cannot fix a material failure within a reasonable time (and in
            any event within 14 days of your report), you may cancel the affected
            service and receive a refund for the unused portion.
          </p>
          <p>
            Refunds are not available for subjective dissatisfaction, missed
            business results, changes in your requirements, or issues caused by
            third-party platforms, your own actions, or content you supplied.
          </p>
        </>
      ),
    },
    {
      id: 'third-party-costs',
      title: '6. Third-party costs',
      content: (
        <p>
          Domains, hosting, plugins, stock assets, licences, and advertising
          spend are usually paid directly by you to the relevant provider and
          are not refundable by us. Any refund is subject to that
          provider&apos;s own policies. Where we pay a third party on your
          behalf with your authorisation, that amount is non-refundable once
          spent.
        </p>
      ),
    },
    {
      id: 'how-to-request',
      title: '7. How to request a refund',
      content: (
        <>
          <p>To request a refund, contact us with:</p>
          <ul>
            <li>your business name;</li>
            <li>the email address used for the invoice; and</li>
            <li>your invoice reference (if available); and</li>
            <li>a short explanation of the request.</li>
          </ul>
          <p>
            Email <a href={`mailto:${brand.email}`}>{brand.email}</a> with the
            subject &quot;Refund request&quot;. We aim to respond within 2
            business days.
          </p>
          <p>
            Approved refunds are issued by Taha Acts to the original payment
            method where possible. Processing times depend on the payment method
            and provider. Currency conversion differences and third-party fees
            are not refundable by us.
          </p>
        </>
      ),
    },
    {
      id: 'chargebacks',
      title: '8. Payment disputes',
      content: (
        <p>
          If you have a billing problem, please contact us first so we can try to
          resolve it quickly. Fraudulent or abusive disputes may result in
          suspension of your services.
        </p>
      ),
    },
    {
      id: 'statutory-rights',
      title: '9. Your statutory rights',
      content: (
        <>
          <p>
            Nothing in this policy limits any mandatory consumer rights you have
            under the law of your country.
          </p>
          <p>
            If you are a consumer in the European Union or the United Kingdom,
            you may have a statutory right to withdraw from a distance contract
            within 14 days. By asking us to begin work immediately, you
            acknowledge that you may lose that withdrawal right once the service
            has been fully performed; if it has only partly been performed, you
            may be charged for the work done. Our 14-day guarantee is in addition
            to those rights.
          </p>
        </>
      ),
    },
    {
      id: 'changes',
      title: '10. Changes to this policy',
      content: (
        <p>
          We may update this Refund Policy from time to time. The version in
          effect at the time of your purchase applies to that purchase. We will
          post any updated version on this page with a new &quot;Last
          updated&quot; date.
        </p>
      ),
    },
    {
      id: 'contact',
      title: '11. Contact us',
      content: (
        <>
          <p>Questions about a refund or cancellation? Contact us:</p>
          <ContactDetails />
        </>
      ),
    },
  ],
};


const terms = {
  key: 'terms',
  path: legalPaths.terms,
  eyebrow: 'LEGAL \u00B7 AGREEMENT',
  title: 'Terms of Service',
  intro:
    'These Terms of Service govern your use of the Taha Acts website and services. By using the website, submitting an enquiry, or purchasing a plan, you agree to these terms. Please read them carefully.',
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: 'agreement',
      title: '1. Agreement',
      content: (
        <>
          <p>
            These Terms of Service (&quot;Terms&quot;) form an agreement between
            you (&quot;you&quot;, &quot;client&quot;) and Taha Acts
            (&quot;Taha Acts&quot;, &quot;we&quot;, &quot;us&quot;). They apply
            to your use of our website and to all services we provide.
          </p>
          <p>
            We do not take online payments through this website. We agree scope
            and pricing with you, then issue an invoice personally after a
            consultation/meeting. If a third-party payment processor is used for a
            specific invoice, that processor&apos;s terms apply to the payment
            processing.
          </p>
        </>
      ),
    },
    {
      id: 'services',
      title: '2. Our services',
      content: (
        <>
          <p>
            We provide monthly website, branding, and social media packages, as
            well as custom and Enterprise consulting services. The features
            included in each package are described on our website at the time of
            purchase. Custom work is described in the quote or proposal we send
            you.
          </p>
          <ul>
            <li>
              <strong>Starting dates.</strong> Work begins after we receive the
              required information, access, and the first payment.
            </li>
            <li>
              <strong>Posting and delivery.</strong> &quot;Daily&quot; posting
              means 20 posts per month, published on weekdays (Monday to Friday).
              Reels, stories, and platform counts are those listed in your
              package.
            </li>
            <li>
              <strong>Support.</strong> Starter and Growth plans include replies
              within 24 hours. Pro includes priority replies within 4 business
              hours. Business hours are Monday to Friday, Pakistan time,
              excluding public holidays.
            </li>
            <li>
              <strong>Website edits.</strong> Plans include the number of edits
              stated in the package. &quot;Unlimited&quot; edits on Pro are
              subject to fair use and reasonable turnaround.
            </li>
            <li>
              <strong>Third-party platforms.</strong> Some services depend on
              platforms such as Meta, Google, TikTok, and LinkedIn. We are not
              responsible for their approval processes, policies, outages, or
              account restrictions.
            </li>
          </ul>
          <p>
            We do not guarantee specific business results, search rankings,
            follower counts, traffic, or sales. Marketing outcomes depend on many
            factors outside our control.
          </p>
        </>
      ),
    },
    {
      id: 'client-responsibilities',
      title: '3. Your responsibilities',
      content: (
        <>
          <p>To help us deliver the services, you agree to:</p>
          <ul>
            <li>provide accurate contact and business information and keep it up to date;</li>
            <li>give us timely access to the domains, hosting, social accounts, and materials we need;</li>
            <li>review and approve content, designs, and posts within reasonable timeframes;</li>
            <li>ensure that all content, images, logos, and data you provide are accurate and do not infringe anyone&apos;s rights;</li>
            <li>comply with applicable laws and the rules of any platform we use on your behalf; and</li>
            <li>keep your account credentials secure and tell us promptly about any unauthorised use.</li>
          </ul>
          <p>
            Delays caused by missing information, approvals, access, or payment
            may affect timelines. We are not responsible for those delays, and
            fees remain payable.
          </p>
        </>
      ),
    },
    {
      id: 'term-cancellation',
      title: '4. Term, cancellation, and termination',
      content: (
        <>
          <p>
            Each plan begins with a <strong>6-month minimum term</strong> from
            your first billing date. After that, the plan continues on a
            month-to-month basis until cancelled.
          </p>
          <p>
            You may cancel a month-to-month plan by giving us at least{' '}
            <strong>30 days&apos; written notice</strong> before your next
            billing date. Cancellation takes effect at the end of the current
            billing period or 30 days after notice, whichever is later. You will
            continue to have access to the services until then.
          </p>
          <p>
            If you cancel during the minimum term, the remaining fees for that
            term remain due. Refunds are governed by our Refund Policy.
          </p>
          <p>
            We may suspend or terminate your services if you fail to pay, breach
            these Terms, use the services for unlawful or abusive purposes, or
            create a risk for our team, clients, or platforms. Where reasonable,
            we will give you notice and an opportunity to fix the issue first.
          </p>
          <p>
            When the agreement ends, you must pay all outstanding fees. We will
            hand over client-owned assets and content as reasonably requested,
            subject to our Privacy Policy and legal retention requirements.
          </p>
        </>
      ),
    },
    {
      id: 'fees-payment',
      title: '5. Fees, billing, and taxes',
      content: (
        <>
          <p>
            Prices are shown in US dollars on the website unless stated
            otherwise. Any applicable taxes or third-party fees will be
            communicated on the invoice or before payment is requested.
          </p>
          <ul>
            <li>
              <strong>Setup fees.</strong> One-time setup fees apply to monthly
              plans and are included with 6-month commitments as stated on the
              package.
            </li>
            <li>
              <strong>Renewals and invoices.</strong> After the initial 6-month
              commitment, plans continue month-to-month until cancelled. We will
              invoice you personally according to the agreed billing schedule.
            </li>
            <li>
              <strong>Price changes.</strong> We may change prices with at least
              30 days&apos; notice before the next billing period. If you continue
              the service after that date, you accept the new price.
            </li>
            <li>
              <strong>Third-party costs.</strong> Domains, ad spend, premium
              plugins, stock assets, and similar third-party costs are paid
              directly by you unless we agree otherwise in writing.
            </li>
            <li>
              <strong>Failed/late payments.</strong> If a payment is late, we may
              suspend services until the amount is paid. We will try to notify you
              before suspending.
            </li>
          </ul>
          <p>
            <strong>Invoicing.</strong> Taha Acts is responsible for the services
            we provide and for invoices we issue. If a third-party processor is
            used for a specific invoice, that processor handles the payment
            transaction under its own terms.
          </p>
        </>
      ),
    },
    {
      id: 'intellectual-property',
      title: '6. Intellectual property',
      content: (
        <>
          <p>
            The website and our pre-existing materials, including our name, logo,
            templates, code libraries, frameworks, methods, and know-how, are
            owned by us or our licensors and are protected by intellectual
            property laws.
          </p>
          <p>
            You retain ownership of the content, logos, images, and data you
            provide. You grant us a licence to use them as needed to provide the
            services.
          </p>
          <p>
            Once you have paid in full for a project, you own the final brand
            assets and website content created specifically for you. We retain
            ownership of underlying code, frameworks, templates, and pre-existing
            materials, and grant you a perpetual, non-exclusive licence to use
            them as incorporated into your deliverables. Third-party assets
            remain subject to their own licences.
          </p>
          <p>
            Unless you ask us in writing not to, we may showcase the work in our
            portfolio and marketing.
          </p>
        </>
      ),
    },
    {
      id: 'acceptable-use',
      title: '7. Acceptable use',
      content: (
        <>
          <p>You may not use our services to:</p>
          <ul>
            <li>break any law or regulation;</li>
            <li>infringe intellectual property, privacy, or other rights;</li>
            <li>publish hateful, harassing, defamatory, deceptive, or violent content;</li>
            <li>distribute malware, run scams, or engage in fraudulent or misleading activity; or</li>
            <li>violate the rules of any social media, advertising, or payment platform.</li>
          </ul>
          <p>
            We may refuse or remove content, or suspend services, if we reasonably
            believe this section has been breached.
          </p>
        </>
      ),
    },
    {
      id: 'third-party-services',
      title: '8. Third-party services',
      content: (
        <p>
          Our services rely on third-party providers such as hosting providers,
          domain registrars, Meta, Google, TikTok, and LinkedIn. Those providers
          have their own terms, policies, availability, and pricing. We are not
          responsible for their outages, policy changes, account suspensions, or
          data loss, and we are not liable for any act or omission of a
          third-party provider.
        </p>
      ),
    },
    {
      id: 'confidentiality',
      title: '9. Confidentiality',
      content: (
        <p>
          Each party may receive confidential information from the other. The
          receiving party will use it only to perform this agreement, protect it
          with reasonable care, and not disclose it to others except to
          personnel and advisers who need to know. This does not apply to
          information that is public, independently developed, or required to be
          disclosed by law. These obligations survive the end of the agreement.
        </p>
      ),
    },
    {
      id: 'disclaimers',
      title: '10. Disclaimers',
      content: (
        <>
          <p>
            We will provide the services with reasonable skill and care. To the
            maximum extent permitted by law, all other warranties, conditions,
            and representations, whether express or implied, are excluded.
          </p>
          <p>
            We do not warrant that services will be uninterrupted, error-free, or
            that third-party platforms will remain available. We do not guarantee
            any particular business result, ranking, reach, engagement, or
            revenue.
          </p>
          <p>
            Nothing in these Terms excludes any warranty or right that cannot
            lawfully be excluded, including your mandatory consumer rights.
          </p>
        </>
      ),
    },
    {
      id: 'liability',
      title: '11. Limitation of liability',
      content: (
        <>
          <p>
            To the maximum extent permitted by law, neither party is liable for
            indirect, incidental, special, consequential, or punitive damages, or
            for loss of profits, revenue, data, goodwill, or business
            opportunity, arising out of or related to these Terms or the
            services.
          </p>
          <p>
            Our total aggregate liability for all claims relating to the services
            is limited to the greater of (a) the fees you paid to us for the
            affected service in the 6 months before the event giving rise to the
            claim, or (b) USD 100.
          </p>
          <p>
            Nothing in these Terms limits liability for fraud, wilful misconduct,
            death or personal injury caused by negligence, or any liability that
            cannot be limited by law. Your mandatory consumer rights are not
            affected.
          </p>
        </>
      ),
    },
    {
      id: 'indemnity',
      title: '12. Indemnity',
      content: (
        <p>
          You agree to indemnify and hold harmless Taha Acts and its team from
          claims, losses, liabilities, and reasonable costs arising from your
          content, your breach of these Terms, your unlawful use of the services,
          or your infringement of another party&apos;s rights. We will notify you
          of any such claim and cooperate reasonably in your defence.
        </p>
      ),
    },
    {
      id: 'changes',
      title: '13. Changes to these Terms',
      content: (
        <p>
          We may update these Terms from time to time. The version in effect at
          the time of your purchase applies to that purchase. We will post the
          revised Terms on this page and update the &quot;Last updated&quot;
          date. For material changes, we will give at least 30 days&apos; notice
          where practicable. Continued use of the services after the effective
          date means you accept the updated Terms.
        </p>
      ),
    },
    {
      id: 'governing-law',
      title: '14. Governing law and disputes',
      content: (
        <>
          <p>
            These Terms are governed by the laws of Pakistan. Subject to the
            paragraph below, the courts of Lahore, Pakistan have exclusive
            jurisdiction over disputes.
          </p>
          <p>
            Before starting formal proceedings, please contact us so we can try to
            resolve the issue informally within 30 days. If you are a consumer,
            nothing in this section prevents you from bringing a claim in your
            local courts or relying on mandatory consumer protections in your
            country of residence.
          </p>
        </>
      ),
    },
    {
      id: 'general',
      title: '15. General',
      content: (
        <ul>
          <li>
            <strong>Entire agreement.</strong> These Terms, the Refund Policy,
            and the Privacy Policy form the entire agreement between us about the
            services and replace any prior discussions.
          </li>
          <li>
            <strong>Severability.</strong> If any provision is found invalid, the
            remaining provisions continue in effect.
          </li>
          <li>
            <strong>No waiver.</strong> A failure to enforce a provision is not a
            waiver of it.
          </li>
          <li>
            <strong>Assignment.</strong> You may not assign these Terms without
            our consent. We may assign them to a successor or buyer.
          </li>
          <li>
            <strong>Force majeure.</strong> Neither party is liable for delays
            caused by events beyond its reasonable control.
          </li>
          <li>
            <strong>Notices.</strong> Notices to you may be sent to the email
            address on your account. Notices to us must be sent to the email
            address below.
          </li>
          <li>
            <strong>Survival.</strong> Provisions that by their nature should
            survive termination will do so.
          </li>
        </ul>
      ),
    },
    {
      id: 'contact',
      title: '16. Contact us',
      content: (
        <>
          <p>Questions about these Terms? Contact us:</p>
          <ContactDetails />
        </>
      ),
    },
  ],
};

const cookie = {
  key: 'cookie',
  path: legalPaths.cookie,
  eyebrow: 'LEGAL \u00B7 COOKIES',
  title: 'Cookie Policy',
  intro:
    'This Cookie Policy explains how Taha Acts uses cookies and similar technologies on this website, what they do, and how you can control them. It should be read together with our Privacy Policy.',
  lastUpdated: LAST_UPDATED,
  sections: [
    {
      id: 'what-are-cookies',
      title: '1. What are cookies?',
      content: (
        <>
          <p>
            Cookies are small text files placed on your device when you visit a
            website. They are widely used to make websites work, remember your
            preferences, and provide information to website owners.
          </p>
          <p>
            This policy also covers similar technologies such as local storage,
            session storage, and pixels. References to &quot;cookies&quot;
            include these technologies where relevant.
          </p>
        </>
      ),
    },
    {
      id: 'how-we-use-cookies',
      title: '2. How we use cookies',
      content: (
        <>
          <p>We keep our use of cookies minimal. On this website, we use:</p>
          <ul>
            <li>
              <strong>Strictly necessary local storage</strong> to run the
              website and remember your cookie choice.
            </li>
            <li>
              <strong>No advertising, profiling, or third-party analytics
              cookies.</strong> We do not sell personal information or use
              cookies to track you across other websites.
            </li>
          </ul>
          <p>
            We may add optional analytics in the future. If we do, we will only
            set those cookies after you give consent, and we will update this
            policy and our consent banner first.
          </p>
        </>
      ),
    },
    {
      id: 'categories',
      title: '3. Cookie categories',
      content: (
        <ul>
          <li>
            <strong>Strictly necessary.</strong> Required for the website to
            function and remember your preference. These cannot be switched off
            through our banner.
          </li>
          <li>
            <strong>Analytics (not currently used).</strong> Would help us
            understand how visitors use the site so we can improve it. If
            introduced, these cookies will be optional and set only with your
            consent.
          </li>
          <li>
            <strong>Marketing and advertising (not currently used).</strong> We
            do not currently use these cookies.
          </li>
        </ul>
      ),
    },
    {
      id: 'cookies-we-use',
      title: '4. Cookies and storage we use',
      content: (
        <>
          <p>
            The table below describes the storage we are aware of.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-white/20 text-[#F8FAFC]">
                  <th scope="col" className="py-3 pr-4 font-heading text-[11px] font-bold uppercase tracking-[0.12em]">Name / provider</th>
                  <th scope="col" className="py-3 pr-4 font-heading text-[11px] font-bold uppercase tracking-[0.12em]">Purpose</th>
                  <th scope="col" className="py-3 font-heading text-[11px] font-bold uppercase tracking-[0.12em]">Category</th>
                </tr>
              </thead>
              <tbody>
                <tr className="align-top">
                  <td className="py-3 pr-4">
                    <span className="font-medium text-[#F8FAFC]">taha-acts:cookie-consent</span>
                    <br />
                    <span className="text-xs text-[#94A3B8]">Taha Acts (local storage)</span>
                  </td>
                  <td className="py-3 pr-4">Stores your cookie choice so we do not ask on every page.</td>
                  <td className="py-3">Strictly necessary</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#94A3B8]">
            The consent entry is stored in your browser&apos;s local storage, not
            as a traditional cookie. It remains until you clear your browser
            storage or change your choice.
          </p>
        </>
      ),
    },
    {
      id: 'third-party-cookies',
      title: '5. Third-party cookies',
      content: (
        <p>
          We do not currently load third-party payment, analytics, or
          advertising cookies on this website. If we add a third-party service in
          the future (for example analytics or an embedded payment tool), we will
          update this policy and ask for consent where required.
        </p>
      ),
    },
    {
      id: 'managing-cookies',
      title: '6. Managing your cookies',
      content: (
        <>
          <p>
            When you first visit, our cookie banner lets you accept all optional
            cookies or use essential cookies only. You can change your choice at
            any time using the <strong>Cookie settings</strong> link in the
            footer.
          </p>
          <p>
            You can also block or delete cookies through your browser settings.
            If you block strictly necessary local storage, some parts of the site
            may not remember your preferences.
          </p>
          <p>
            Because we do not currently use optional analytics or advertising
            cookies, there are no non-essential cookies to disable on this site
            today. Your saved preference will apply if we add optional cookies in
            the future, and we will ask again where required.
          </p>
        </>
      ),
    },
    {
      id: 'do-not-track',
      title: '7. Do Not Track and similar signals',
      content: (
        <p>
          Some browsers send &quot;Do Not Track&quot; or Global Privacy Control
          signals. Because we do not currently track visitors across sites or use
          advertising cookies, these signals do not change how this website
          behaves. If we add optional analytics in the future, we will honour
          applicable opt-out signals where required by law.
        </p>
      ),
    },
    {
      id: 'changes',
      title: '8. Changes to this policy',
      content: (
        <p>
          We may update this Cookie Policy if our use of cookies changes or if
          the law requires it. We will post the updated policy on this page with
          a new &quot;Last updated&quot; date. If we introduce new optional
          cookies, we will ask for consent again where required.
        </p>
      ),
    },
    {
      id: 'contact',
      title: '9. Contact us',
      content: (
        <>
          <p>Questions about cookies or this policy? Contact us:</p>
          <ContactDetails />
        </>
      ),
    },
  ],
};

export const legalPages = { privacy, refund, terms, cookie };

export { legalNav };

export function getLegalPage(key) {
  return legalPages[key] ?? null;
}
