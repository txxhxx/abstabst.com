import { A, H3, P, UL } from "@/components/legal-page";
import { CONTACT_EMAIL } from "@/components/site-nav";
import type { LegalDocument } from "./types";

const mail = <A href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</A>;

export const termsEn: LegalDocument = {
  title: "Terms of Use",
  metaDescription:
    "The terms for using Abstract's apps, PhotoStar and Instance, including subscriptions and in-app purchases.",
  effectiveDate: "2026-11-29",
  intro: (
    <P>
      These terms apply when you download or use an app made by Abstract — currently{" "}
      <strong>PhotoStar</strong> and <strong>Instance</strong> — on any platform. By using an
      app, you agree to these terms. Please also read our{" "}
      <A href="/privacy">Privacy Policy</A>.
    </P>
  ),
  sections: [
    {
      id: "about",
      title: "About these terms",
      body: (
        <>
          <P>
            The apps are provided by Abstract (&ldquo;we&rdquo;, &ldquo;us&rdquo;). Sections 1 to
            10 apply to every app; the sections that follow add points specific to each app.
          </P>
          <P>
            If you got an app from the App Store, Apple&rsquo;s{" "}
            <A href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">
              Licensed Application End User License Agreement
            </A>{" "}
            also applies. If you got it from Google Play, the{" "}
            <A href="https://play.google/intl/en_us/about/play-terms/">Google Play Terms of Service</A>{" "}
            also apply. Where these terms conflict with those, the store&rsquo;s terms prevail for
            the app obtained from that store.
          </P>
        </>
      ),
    },
    {
      id: "license",
      title: "Your license",
      body: (
        <>
          <P>
            We grant you a personal, non-exclusive, non-transferable, revocable license to use the
            apps on devices you own or control, for your own non-commercial purposes.
          </P>
          <P>You agree not to:</P>
          <UL>
            <li>copy, modify, resell or redistribute the apps;</li>
            <li>
              reverse engineer or decompile the apps, except where the law allows it despite this
              restriction;
            </li>
            <li>circumvent purchase checks or other technical protections;</li>
            <li>use the apps to break the law or infringe the rights of others.</li>
          </UL>
          <P>
            The apps, their design and the Abstract, PhotoStar and Instance names and marks belong
            to us. These terms do not give you any rights to them beyond the license above.
          </P>
        </>
      ),
    },
    {
      id: "your-content",
      title: "Your content and backups",
      body: (
        <>
          <P>
            Your photos, tags, lists and other content remain yours. The apps store them on your
            device, and we do not access them.
          </P>
          <P>
            Because your content lives on your device, it can be lost if you delete the app, reset
            or lose your device, or if storage fails. You are responsible for keeping backups — the
            apps offer export features, and your device&rsquo;s own backup can include app data.
          </P>
        </>
      ),
    },
    {
      id: "purchases",
      title: "Subscriptions and purchases",
      body: (
        <>
          <P>
            Some features require a paid subscription or a one-time purchase. Prices, billing
            periods and what is included are shown in the app before you buy.
          </P>
          <UL>
            <li>
              <strong>Billing.</strong> Payment is charged to your Apple ID or Google Play account
              when you confirm the purchase.
            </li>
            <li>
              <strong>Auto-renewal.</strong> Subscriptions renew automatically at the end of each
              billing period at the then-current price, unless you cancel at least 24 hours before
              the period ends. Your account is charged for renewal within the 24 hours before the
              period ends.
            </li>
            <li>
              <strong>Cancelling.</strong> Manage or cancel a subscription in your App Store
              account settings or in Google Play under Payments &amp; subscriptions. Cancelling
              stops future renewals; paid features stay on until the end of the current period.
            </li>
            <li>
              <strong>Free trials.</strong> If a free trial is offered, it converts to a paid
              subscription at the end of the trial unless you cancel at least 24 hours before it
              ends. Any unused part of a trial ends when you purchase a subscription.
            </li>
            <li>
              <strong>One-time purchases</strong> (such as a lifetime unlock) are tied to the
              store account used to buy them and can be restored on your other devices with
              &ldquo;Restore Purchases&rdquo;.
            </li>
            <li>
              <strong>Refunds</strong> are handled by Apple or Google under their refund policies.
              We cannot issue refunds for store purchases directly. Nothing in these terms limits
              rights you have under consumer protection law.
            </li>
          </UL>
          <P>
            If we change a subscription price, the store will notify you as its rules require, and
            you can cancel before the new price applies.
          </P>
        </>
      ),
    },
    {
      id: "changes-to-apps",
      title: "Changes to the apps",
      body: (
        <P>
          We continually improve the apps and may add, change or remove features. If we remove a
          feature you paid for, or stop offering an app, we will try to give reasonable notice
          and, for a subscription, you will not be charged for periods after the feature or app is
          no longer available. Content stored on your device remains yours, and we will try to
          keep export available so you can take it with you.
        </P>
      ),
    },
    {
      id: "third-party",
      title: "Third-party services and links",
      body: (
        <P>
          The apps use services provided by your device platform, such as purchases and map
          lookups, which are governed by their providers&rsquo; terms. Links you save or open
          lead to websites we do not control, and we are not responsible for their content.
        </P>
      ),
    },
    {
      id: "disclaimer",
      title: "Disclaimer",
      body: (
        <P>
          We work hard to make the apps reliable, but they are provided &ldquo;as is&rdquo; and
          &ldquo;as available&rdquo;. To the extent permitted by law, we do not promise that the
          apps will be uninterrupted or error-free, or that they will meet every need.
        </P>
      ),
    },
    {
      id: "liability",
      title: "Limitation of liability",
      body: (
        <P>
          To the extent permitted by law, we are not liable for indirect, incidental or
          consequential damages, or for loss of data that you could have prevented by keeping a
          backup. Our total liability for any claim relating to an app is limited to the amount
          you paid for that app in the twelve months before the claim. Nothing in these terms
          limits liability for damage caused by our intent or gross negligence, or any liability
          that cannot be limited by law.
        </P>
      ),
    },
    {
      id: "changes",
      title: "Changes to these terms",
      body: (
        <P>
          We may update these terms when the apps or the law change. The effective date at the top
          shows the current version. We will announce significant changes in the app or on this
          website at least 7 days in advance (30 days for changes that are unfavorable to you).
          If you keep using an app after changes take effect, you accept the updated terms; if
          you do not agree, you can stop using the app and cancel any subscription.
        </P>
      ),
    },
    {
      id: "law",
      title: "Governing law and contact",
      body: (
        <>
          <P>
            These terms are governed by the laws of the Republic of Korea, without limiting any
            mandatory consumer protection laws of the country where you live. Disputes go to the
            competent court under the Korean Civil Procedure Act.
          </P>
          <P>Questions about these terms: {mail}</P>
        </>
      ),
    },
    {
      id: "photostar",
      title: "PhotoStar",
      body: (
        <>
          <P>
            PhotoStar Pro is offered as an auto-renewing subscription and, on the App Store, also
            as a one-time lifetime purchase. Section 4 applies to both.
          </P>
          <H3>Changes to your photo library</H3>
          <P>
            Some actions — such as deleting items or the automatic clean-up of duplicates — change
            your photo library. They run only when you confirm them, and removed items go to the
            system trash or Recently Deleted, where they can be recovered for a limited time set
            by your device. Please review what will be removed before you confirm.
          </P>
          <H3>Suggestions</H3>
          <P>
            AutoTag, duplicate detection and similar features make suggestions based on patterns.
            They can be wrong, so check results before relying on them.
          </P>
        </>
      ),
    },
    {
      id: "instance",
      title: "Instance",
      body: (
        <>
          <P>
            Product names, prices and links in Instance are notes you enter yourself. We do not
            check them, and Instance is not a store — any purchase you make through a saved link
            is between you and that seller.
          </P>
          <P>
            Sign-in, cloud sync and Instance Pro are in preparation and not yet available. When
            they launch, any additional terms will be added here before they apply to you.
          </P>
        </>
      ),
    },
  ],
};
