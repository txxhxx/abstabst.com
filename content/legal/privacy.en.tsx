import { A, Facts, H3, P, UL } from "@/components/legal-page";
import { CONTACT_EMAIL } from "@/components/site-nav";
import type { LegalDocument } from "./types";

const mail = <A href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</A>;

export const privacyEn: LegalDocument = {
  title: "Privacy Policy",
  metaDescription:
    "How Abstract's apps, PhotoStar and Instance, handle your information: kept on your device, no accounts, no ads, no tracking.",
  effectiveDate: "2026-11-29",
  intro: (
    <>
      <P>
        This policy covers the apps made by Abstract — <strong>PhotoStar</strong> and{" "}
        <strong>Instance</strong> — on every platform they are offered on, and this website,
        abstabst.com. The short version: our apps keep your data on your device. We do not run
        accounts, we do not have servers that receive your photos or lists, and we do not use
        advertising, tracking or analytics.
      </P>
    </>
  ),
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      body: (
        <>
          <P>
            Abstract (&ldquo;we&rdquo;, &ldquo;us&rdquo;) is the developer of PhotoStar and
            Instance and is responsible for how personal information is handled under this
            policy. You can reach us at {mail}.
          </P>
        </>
      ),
    },
    {
      id: "approach",
      title: "How our apps handle data",
      body: (
        <>
          <P>All of our apps follow the same rules:</P>
          <UL>
            <li>
              <strong>On your device.</strong> What you create in an app — tags, ratings, lists,
              items, photos you attach — is stored in the app&rsquo;s storage on your device. It
              is not sent to us.
            </li>
            <li>
              <strong>No account.</strong> You can use every feature without signing up. We do
              not ask for your name, email address or phone number.
            </li>
            <li>
              <strong>No ads, tracking or analytics.</strong> Our apps contain no advertising
              SDKs, do not use advertising identifiers, do not track you across apps or websites,
              and do not include third-party analytics or crash-reporting SDKs.
            </li>
            <li>
              <strong>No sale or sharing.</strong> We do not sell personal information or share
              it with third parties.
            </li>
          </UL>
          <P>
            Each app is described in its own section below so you can see exactly what it reads
            and keeps.
          </P>
        </>
      ),
    },
    {
      id: "photostar",
      title: "PhotoStar",
      body: (
        <>
          <P>
            PhotoStar is a visual archive for organizing the photos and videos already on your
            device, available for iPhone, iPad and Mac (App Store) and Android (Google Play).
          </P>
          <Facts
            rows={[
              [
                "Photo library",
                "Reads the photos and videos you allow — your whole library or only the items you select — to display and organize them. Media is never uploaded.",
              ],
              [
                "Organization data",
                "Tags, star ratings, smart lists, albums, stacks, hidden-item settings and other metadata you add. Stored on your device only.",
              ],
              [
                "AutoTag (iOS)",
                "Learns your tags from examples using Apple's on-device Vision and Core ML. Image features, models and results stay on the device. No face recognition or identification of people.",
              ],
              [
                "Hidden items",
                "Can be locked with Face ID, Touch ID or your device passcode. Authentication is handled by the operating system; PhotoStar never receives biometric data.",
              ],
              [
                "Location",
                "Reads location metadata already embedded in your photos to show and search places. See “Services provided by Apple and Google” for how place names are looked up on iOS.",
              ],
              [
                "Purchases",
                "PhotoStar Pro subscriptions and one-time purchases are processed by Apple or Google. See “Purchases”.",
              ],
              [
                "Backup files (Android)",
                "If you export a metadata backup, the file is created on your device and saved where you choose.",
              ],
            ]}
          />
          <H3>Changes to your library</H3>
          <P>
            PhotoStar only changes your photo library when you ask it to — for example, when you
            delete an item or confirm a clean-up of duplicates, which moves items to the system
            trash or Recently Deleted.
          </P>
          <H3>Deleting PhotoStar data</H3>
          <P>
            Removing a tag or rating deletes it immediately. Uninstalling PhotoStar deletes all of
            its data from your device; the original photos and videos stay in your photo library.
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
            Instance is an app for listing the things you own or plan to buy, and linking each
            one to a product later. It is available for Android (Google Play), and an iOS version
            is planned; this section will apply to it as well.
          </P>
          <Facts
            rows={[
              [
                "Lists and items",
                "List names, item names, status (owned, planned), and product name, price and link you enter. Stored on your device only.",
              ],
              [
                "Photos",
                "Only images you pick with the system photo picker or paste yourself are copied into the app's storage. Instance does not request access to your whole photo library.",
              ],
              ["Clipboard", "Read only at the moment you tap Paste, to attach an image."],
              ["Settings", "Theme, haptics and language. Stored on your device."],
              [
                "Widget",
                "The home-screen widget shows your list names and item counts. Anyone who can see your home screen can see it.",
              ],
              [
                "Export and restore",
                "Backup (.zip) and spreadsheet (.csv) files are created on your device and saved where you choose. They are not sent anywhere.",
              ],
            ]}
          />
          <P>
            The current version of Instance does not connect to the internet. Links you save open
            in your browser only when you tap them.
          </P>
          <H3>Features in preparation</H3>
          <P>
            Sign-in, cloud backup and sync, and an Instance Pro subscription are shown in the app
            as &ldquo;coming soon&rdquo; and are not active. Before any of them launches, we will
            update this policy to describe exactly what is collected, why, where it is stored and
            how to delete it — including how to delete an account.
          </P>
          <H3>Deleting Instance data</H3>
          <P>
            Delete individual items or lists at any time, or remove everything in{" "}
            <strong>Settings → Advanced → Delete all data</strong>. Uninstalling the app also
            deletes its data from your device.
          </P>
        </>
      ),
    },
    {
      id: "purchases",
      title: "Purchases",
      body: (
        <>
          <P>
            Paid features are sold through the App Store and Google Play. Apple or Google
            processes the payment under its own terms and privacy policy; we never receive your
            name, payment card or billing details.
          </P>
          <P>
            To unlock paid features, the app reads the verified purchase or subscription status
            that the store provides on your device (such as the product, its expiry date and
            whether it is active). This status is kept on your device and is not sent to us.
          </P>
        </>
      ),
    },
    {
      id: "platform-services",
      title: "Services provided by Apple and Google",
      body: (
        <>
          <P>
            Some features rely on services built into your device. When you use them, the
            information goes to Apple or Google directly, under their privacy policies — not to
            us.
          </P>
          <UL>
            <li>
              <strong>Place names (PhotoStar on iOS).</strong> To show and search the name of the
              place where a photo was taken, PhotoStar sends that photo&rsquo;s location
              coordinates to Apple Maps. No image or other data is sent.
            </li>
            <li>
              <strong>Device backups.</strong> If iCloud Backup or Google backup is turned on for
              your device, the operating system may include app data in that backup. You control
              this in your device settings.
            </li>
            <li>
              <strong>App stores.</strong> Apple and Google may collect information when you
              download, update or buy an app, as described in their policies.
            </li>
          </UL>
          <P>
            Apple:{" "}
            <A href="https://www.apple.com/legal/privacy/">apple.com/legal/privacy</A> · Google:{" "}
            <A href="https://policies.google.com/privacy">policies.google.com/privacy</A>
          </P>
          <P>
            We do not entrust the processing of personal information to any third party, and we
            do not provide personal information to third parties.
          </P>
        </>
      ),
    },
    {
      id: "contacting-us",
      title: "When you contact us, and this website",
      body: (
        <>
          <P>
            If you email us, we receive your email address and whatever you write, and use them
            only to reply and resolve your request.
          </P>
          <P>
            This website does not use cookies, analytics or advertising. Like any website, our
            hosting provider processes standard technical information — such as IP address and
            browser type — to deliver pages and protect the site. The project brief form on our
            Collaborate page opens your own mail app; nothing is sent until you send the email.
          </P>
        </>
      ),
    },
    {
      id: "retention",
      title: "How long data is kept",
      body: (
        <>
          <UL>
            <li>
              <strong>App data</strong> stays on your device until you delete it or uninstall the
              app. We hold no copy.
            </li>
            <li>
              <strong>Emails</strong> are kept while we handle your request and deleted within
              one year after it is resolved, unless a law requires us to keep them longer.
            </li>
          </UL>
        </>
      ),
    },
    {
      id: "your-rights",
      title: "Your rights and choices",
      body: (
        <>
          <P>
            Depending on where you live, you may have the right to access, correct, delete or
            restrict the processing of your personal information, to withdraw consent, and to
            complain to a data protection authority.
          </P>
          <P>
            Because app data stays on your device, you can view, change and delete it directly in
            the app at any time. You can also revoke photo access in your device settings. For
            any information we hold — such as an email you sent — write to {mail} and we will
            respond without undue delay, and within the period required by law.
          </P>
        </>
      ),
    },
    {
      id: "children",
      title: "Children",
      body: (
        <P>
          Our apps are for a general audience and are not directed at children under 14. We do
          not knowingly collect personal information from children. If you believe a child has
          sent us personal information, contact us and we will delete it.
        </P>
      ),
    },
    {
      id: "security",
      title: "Security",
      body: (
        <P>
          App data is protected by your device&rsquo;s own security, such as its passcode and
          encryption, and by the app sandbox. We recommend keeping a screen lock on and using the
          export features to keep your own backups.
        </P>
      ),
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: (
        <P>
          We will update this policy when our apps change how they handle data — in particular,
          before launching any feature that sends data off your device. The effective date at the
          top shows the current version. For significant changes, we will also give notice in the
          app or on this website.
        </P>
      ),
    },
    {
      id: "contact",
      title: "Contact",
      body: (
        <>
          <P>
            For privacy questions or requests, contact Abstract&rsquo;s privacy team at {mail}.
          </P>
          <P>
            If you are in Korea and want help with a privacy concern, you can also contact the
            Personal Information Infringement Report Center (privacy.kisa.or.kr, 118) or the
            Personal Information Dispute Mediation Committee (kopico.go.kr, 1833-6972).
          </P>
        </>
      ),
    },
  ],
};
