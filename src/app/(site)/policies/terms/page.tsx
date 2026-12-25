import type { Metadata } from "next";
import { Block, ContentHero, Prose } from "@/components/content/blocks";
import { site } from "@/config/site";
import { terms } from "@/config/terms";
import { pageMeta } from "@/lib/metadata";

export const metadata: Metadata = pageMeta({ title: "Terms and Conditions", description: "The terms for booking holidays and group trips, and for using Find a Travel Partner and messaging, on XOXO Travel.", path: "/policies/terms" });

/* A string is a paragraph; an array is a bullet list. Change `terms.version` in src/config/terms.ts when the wording changes
   in a way people must agree to again. */
type Part = string | string[];
const contact = [`Website: https://xoxo.travel`, `Email: ${site.email}`, `Phone: ${site.phone}`];
const sections: [title: string, ...parts: Part[]][] = [
  ["Introduction",
    "Welcome to XOXO Travel (\"we\", \"our\", \"us\", or \"the Company\").",
    "XOXO Travel operates an online travel platform that enables users to explore, discover and book holiday packages, city tours, day trips and other travel-related services.",
    "These Terms and Conditions govern your access to and use of our website, services and booking facilities.",
    "By accessing our website, creating an account, making a booking or using any of our services, you acknowledge that you have read, understood and agreed to these Terms and Conditions.",
    "If you do not agree with these Terms, please discontinue using our platform."],
  ["Eligibility and User Responsibilities",
    "By using our services, you confirm that:",
    ["You are at least 18 years of age or accessing the platform under the supervision of a parent or legal guardian.", "The information you provide during registration and booking is accurate, complete and current.", "You are legally capable of entering into a binding agreement.", "You will use our platform only for lawful purposes.", "You will not misuse, disrupt or attempt to compromise the security of our platform."],
    "You are responsible for maintaining the confidentiality of your account credentials and for activities conducted through your account."],
  ["Travel Packages and Services",
    "XOXO Travel provides access to various travel experiences, including:",
    ["Domestic and international holiday packages.", "City tours and sightseeing experiences.", "Day trips and curated travel experiences.", "Customized travel itineraries.", "Other travel-related services offered through our platform."],
    "Each package or service may include specific details regarding destinations, itineraries, accommodation, transportation, inclusions, exclusions, duration and pricing.",
    "Customers are advised to carefully review all package information before confirming a booking.",
    "The actual services provided may be subject to availability, weather conditions, operational requirements and circumstances beyond our reasonable control."],
  ["Booking and Confirmation",
    "A booking may be initiated by selecting a travel package, choosing the preferred travel date, specifying the number of travellers and completing the payment process.",
    "A booking will be considered confirmed only after:",
    ["The required booking information has been submitted.", "The applicable payment has been successfully processed.", "The booking has been accepted and confirmation has been communicated by XOXO Travel or the relevant service provider."],
    "A payment receipt or transaction acknowledgement alone does not necessarily constitute final booking confirmation.",
    "We reserve the right to contact customers to verify booking information or request additional details where necessary.",
    "If a booking cannot be fulfilled after payment, the customer will be notified and the applicable refund will be processed in accordance with our Refund and Cancellation Policy."],
  ["Pricing and Payments",
    "All prices displayed on our platform are in Indian Rupees (INR), unless otherwise specified.",
    "The displayed package price may include or exclude taxes, transportation, accommodation, meals, entrance fees, personal expenses and other charges, as indicated in the respective package description.",
    "Payments may be processed through authorised third-party payment gateways.",
    "By making a payment, you agree to the applicable payment gateway terms and conditions.",
    "XOXO Travel does not store complete debit card, credit card or other sensitive payment credentials on its servers unless explicitly disclosed and lawfully authorised.",
    "We reserve the right to correct pricing errors and notify customers of any discrepancies before confirming a booking."],
  ["Cancellation and Refund Policy",
    "Cancellation and refund conditions may vary depending on the package, destination, service provider and time remaining before the scheduled travel date.",
    "The applicable cancellation terms will be communicated during the booking process or in the booking confirmation.",
    "Customers requesting cancellation must contact XOXO Travel through the official support channels.",
    "Refunds, where applicable, will be initiated through the original payment method or another mutually agreed lawful method.",
    "The time taken for a refund to appear in the customer's account may depend on the payment gateway and banking institution.",
    "Certain bookings may be non-refundable, partially refundable or subject to cancellation charges. Such conditions will be disclosed before booking.",
    "Please refer to our separate Refund and Cancellation Policy for further details."],
  ["Changes to Bookings",
    "Requests to modify travel dates, traveller details, package selections or other booking information are subject to availability and approval.",
    "Changes may involve additional charges, administrative fees or cancellation penalties imposed by XOXO Travel or third-party service providers.",
    "We will communicate any applicable charges before processing a requested modification.",
    "XOXO Travel cannot guarantee that every modification request will be accommodated."],
  ["Traveller Responsibilities",
    "Customers are responsible for:",
    ["Providing accurate traveller information.", "Carrying valid government-issued identification.", "Obtaining passports, visas, permits and other required travel documents.", "Complying with applicable immigration, customs and local laws.", "Arriving at designated meeting points and departure locations on time.", "Following safety instructions provided by tour operators and service providers.", "Informing us of relevant requirements that may affect the delivery of the booked service."],
    "Any additional expenses resulting from incomplete documentation, late arrival or failure to comply with travel requirements may be borne by the customer."],
  ["Third-Party Service Providers",
    "Certain travel services may be delivered by independent third-party providers, including hotels, transportation operators, tour guides, activity organisers and other vendors.",
    "XOXO Travel may facilitate bookings and coordinate these services.",
    "The services provided by third parties may be subject to their own terms, policies, operational conditions and availability.",
    "We will take reasonable steps to work with reliable service providers. However, we cannot guarantee the uninterrupted availability or performance of services controlled by independent third parties.",
    "Nothing in these Terms excludes any liability that cannot legally be excluded under applicable law."],
  ["Travel Disruptions and Force Majeure",
    "XOXO Travel shall not be held responsible for delays, interruptions or inability to perform services caused by circumstances beyond its reasonable control, including:",
    ["Natural disasters, floods, earthquakes and extreme weather.", "Government restrictions, travel advisories or regulatory changes.", "Political instability, civil unrest or security emergencies.", "Epidemics and pandemics.", "Strikes, transportation disruptions and infrastructure failures.", "Other unforeseen circumstances beyond reasonable control."],
    "Where such circumstances affect a confirmed booking, we will make reasonable efforts to communicate available alternatives, rescheduling options or applicable refunds in accordance with the relevant booking terms and applicable law."],
  ["Website Usage and Intellectual Property",
    "All content available on the XOXO Travel platform, including text, graphics, photographs, logos, branding, designs, software and other materials, is owned by or licensed to XOXO Travel unless otherwise stated.",
    "You may not reproduce, distribute, modify, publish, commercially exploit or otherwise use our intellectual property without prior written permission.",
    "Users must not:",
    ["Attempt unauthorised access to our systems.", "Upload malicious software or harmful content.", "Interfere with website functionality.", "Use automated systems to scrape or extract platform content without authorisation.", "Misrepresent their identity or submit fraudulent booking information."],
    "We reserve the right to restrict or suspend access where misuse is identified."],
  ["User Accounts and Suspension",
    "XOXO Travel reserves the right to suspend, restrict or terminate accounts where:",
    ["False or misleading information has been provided.", "Fraudulent transactions or booking activities are suspected.", "The platform is being misused.", "A user violates these Terms and Conditions.", "Suspension is required by law or a competent authority."],
    "Where reasonably practicable, affected users will be notified.",
    "Suspension or termination does not remove any legitimate payment, refund or other obligations arising from previously confirmed bookings."],
  ["Limitation of Liability",
    "To the maximum extent permitted by applicable law, XOXO Travel shall not be liable for indirect, incidental or consequential losses arising from the use of the platform or travel services.",
    "Our liability for a particular booking shall be subject to applicable law, the nature of the service and the circumstances of the claim.",
    "Nothing in these Terms excludes liability for fraud, wilful misconduct, gross negligence where legally applicable, or any liability that cannot be excluded under applicable consumer protection laws."],
  ["Privacy and Personal Information",
    "XOXO Travel respects the privacy of its customers.",
    "Personal information collected through our platform may include names, contact details, traveller information, booking records and payment transaction references.",
    "Such information will be collected, processed, stored and used in accordance with our Privacy Policy and applicable data protection laws.",
    "By using our platform, you acknowledge that you have had the opportunity to review our Privacy Policy.",
    "Our Privacy Policy explains how personal information is collected, used, shared, retained and protected."],
  ["Communication and Notifications",
    "By providing your contact details, you agree to receive communications reasonably necessary for processing and managing your bookings.",
    "These may include:",
    ["Booking confirmations.", "Payment notifications.", "Travel updates.", "Cancellation and refund updates.", "Customer support communications.", "Important changes to travel arrangements."],
    "Promotional communications will be handled in accordance with applicable consent and communication requirements. You may opt out of promotional communications where provided."],
  ["Grievance Redressal",
    "For booking-related questions, complaints, refunds or other concerns, customers may contact our support team.",
    ["Company: XOXO Travel", `Email: ${site.email}`, `Phone: ${site.phone}`, "Website: https://xoxo.travel", `Registered Address: ${site.office}`],
    "We will make reasonable efforts to acknowledge and address customer complaints within the timelines required by applicable law.",
    "For privacy-related complaints, please refer to the contact details and grievance procedure in our Privacy Policy."],
  ["Governing Law and Jurisdiction",
    "These Terms and Conditions shall be governed by and interpreted in accordance with the laws of India.",
    "Subject to applicable consumer protection laws and other mandatory legal requirements, disputes arising out of these Terms shall be subject to the jurisdiction of the competent courts at Shivamogga, Karnataka, India.",
    "Nothing in this clause limits any statutory rights or remedies available to consumers under applicable law."],
  ["Amendments to These Terms",
    "XOXO Travel reserves the right to update or modify these Terms and Conditions from time to time.",
    "Changes will be published on this page along with the revised effective or updated date.",
    "Where required by applicable law, we will provide appropriate notice or obtain consent for material changes. If we make a material change, we will ask you to accept the updated Terms before you next book, pay or use Find a Travel Partner.",
    "Continued use of our platform after updated Terms become effective will be subject to the revised Terms, to the extent permitted by law."],
  ["Severability", "If any provision of these Terms is determined to be invalid, unlawful or unenforceable, the remaining provisions shall continue to remain in effect to the extent permitted by law."],
  ["Contact Us",
    "For questions, clarifications or assistance regarding these Terms and Conditions, please contact:",
    ["XOXO Travel", ...contact, `Address: ${site.office}`]],
  ["Find a Travel Partner",
    "XOXO Travel may provide a feature called Find a Travel Partner, which allows registered users to discover, connect and communicate with other individuals who share similar travel interests, destinations, travel dates or preferences.",
    "This feature is intended to help users find potential travel companions and connect with other members of the travel community.",
    "By using this feature, you acknowledge and agree that:",
    ["Information displayed on your travel partner profile may be visible to other registered users, depending on your account and privacy settings.", "You are responsible for ensuring that the information you provide, including your travel interests, destinations, preferences and availability, is accurate and appropriate.", "Connecting with another user does not constitute a confirmed travel arrangement, booking or endorsement by XOXO Travel.", "You are responsible for independently verifying the identity, intentions and credibility of individuals you connect with.", "Any travel arrangements, financial transactions or personal agreements made between users are undertaken at their own discretion and risk."],
    "XOXO Travel does not guarantee the identity, conduct, reliability, availability or intentions of any individual using the Find a Travel Partner feature.",
    "We do not conduct background checks or guarantee that every user profile represents a verified individual unless an explicit verification status is displayed."],
  ["User Interaction and Messaging",
    "XOXO Travel may provide an integrated messaging facility that allows registered users to communicate with one another, including users discovered through the Find a Travel Partner feature.",
    "By using the messaging service, you agree that:",
    ["You will communicate respectfully and lawfully.", "You will not send threatening, abusive, harassing, discriminatory, fraudulent or sexually inappropriate messages.", "You will not use messaging to distribute spam, unsolicited advertisements, malicious links or harmful content.", "You will not impersonate another individual or misrepresent your identity.", "You will not request or misuse another user's sensitive personal, financial or authentication information.", "You will not use the messaging feature for scams, financial exploitation or unlawful activities."],
    "XOXO Travel reserves the right, subject to applicable law and its privacy obligations, to restrict messaging access, investigate reported misuse and take appropriate action against accounts that violate these Terms.",
    "Users should exercise caution before sharing personal information, travel documents, financial details, residential addresses or other sensitive information through messaging."],
  ["User-Generated Content and Profile Information",
    "Users may upload profile photographs, profile descriptions, travel interests, destination preferences, messages and other content through XOXO Travel.",
    "By submitting content, you confirm that:",
    ["You own the content or have the necessary rights and permissions to upload it.", "The content does not violate the rights, privacy or intellectual property of another person.", "The content is not misleading, defamatory, abusive, discriminatory, threatening, fraudulent or unlawful.", "The content does not contain malware, malicious links or other harmful material."],
    "Profile photos: use a recent, clear photo of yourself. Do not upload photos of other people, children, nudity, violence, hateful content, contact details or adverts. Other travellers may see your photo when you turn on Find a Travel Partner. We may remove photos that break these rules, and hide or close the account. You can change or delete your photo at any time from your profile.",
    "You retain ownership of the content you submit.",
    "However, you grant XOXO Travel a limited, non-exclusive licence to host, store, process, display and transmit your content solely as necessary to operate, maintain, secure and provide the platform's features.",
    "This licence will continue only for as long as reasonably necessary for those purposes, subject to applicable legal retention requirements.",
    "XOXO Travel reserves the right to remove, restrict or disable access to content that violates these Terms or applicable law."],
  ["Safety, Reporting and Blocking",
    "The safety of users interacting through XOXO Travel is important to us.",
    "Users are encouraged to:",
    ["Verify travel companion details before making travel arrangements.", "Avoid transferring money to individuals they have met through the platform without independent verification.", "Avoid sharing passwords, OTPs, banking credentials or sensitive identity documents.", "Arrange initial in-person meetings in safe and public locations.", "Inform trusted individuals about independent travel arrangements.", "Report suspicious, abusive, fraudulent or inappropriate behaviour through the available reporting mechanisms."],
    "Where supported by the platform, users may block other accounts to restrict unwanted interactions.",
    "Users may also report accounts, messages, profiles or other content that they believe violate these Terms.",
    "Upon receiving a report, XOXO Travel may review the reported material and take appropriate action, including issuing warnings, restricting communications, removing content, suspending accounts or permanently terminating access.",
    "We may preserve and disclose relevant information where required or permitted by law, including in response to valid legal requests."],
  ["No Guarantee of Travel Companion Safety",
    "XOXO Travel acts as a platform facilitating connections between individuals.",
    "We do not guarantee that users discovered through Find a Travel Partner are trustworthy, safe, compatible or suitable travel companions.",
    "XOXO Travel is not responsible for independently arranged travel plans, accommodation arrangements, transportation, financial exchanges or personal agreements between users.",
    "Users are solely responsible for evaluating potential travel companions and making informed decisions before meeting or travelling together.",
    "Nothing in this section excludes liability that cannot legally be excluded under applicable consumer protection or other laws."],
  ["Prohibited Conduct on Social Features",
    "The following activities are strictly prohibited:",
    ["Harassment, bullying, intimidation or threats.", "Stalking, unwanted repeated contact or targeted abuse.", "Impersonation, identity fraud or misleading profile information.", "Sharing another person's private photographs or personal information without permission.", "Sexual exploitation, coercion or inappropriate solicitation.", "Scams, financial fraud and deceptive travel arrangements.", "Discrimination based on protected characteristics.", "Sharing illegal, abusive or otherwise prohibited material.", "Circumventing account restrictions, blocks or platform security measures."],
    "Violations may result in content removal, account suspension, permanent termination or reporting to appropriate authorities where legally required or appropriate."],
  ["Privacy of Messages and Social Interactions",
    "Information submitted through Find a Travel Partner, user profiles and messaging features may be processed to provide these services.",
    "XOXO Travel may process relevant information for:",
    ["Displaying user profiles and travel preferences.", "Enabling discovery and connections between users.", "Delivering and storing messages.", "Providing reporting, blocking and moderation functionality.", "Detecting fraudulent or abusive activities.", "Maintaining platform security and preventing misuse.", "Complying with applicable legal obligations."],
    "Private messages are not intended to be publicly displayed. However, users should understand that no online communication system can guarantee absolute security.",
    "Access to messages or related information may occur where necessary for security investigations, user reports, technical support or legal compliance, subject to applicable law and our Privacy Policy.",
    "We do not sell private messages or personal information to advertisers.",
    "Please refer to our Privacy Policy for details concerning data collection, storage, access, retention and deletion."],
  ["Suspension of Social and Messaging Features",
    "XOXO Travel reserves the right to temporarily or permanently restrict access to Find a Travel Partner, messaging or related social features if a user:",
    ["Violates these Terms.", "Engages in harassment, fraud or abusive behaviour.", "Creates misleading or fraudulent profiles.", "Misuses messaging facilities.", "Attempts to compromise the security or privacy of other users.", "Creates a risk to the safety or legitimate interests of the community."],
    "Where reasonably practicable, users will be notified of significant enforcement actions, subject to legal and security requirements.",
    "Users may contact our support team to raise concerns regarding account restrictions."],
  ["Changes to Social Features",
    "XOXO Travel may introduce, modify, suspend or discontinue social discovery, travel partner matching, messaging, profile visibility and related community features from time to time.",
    "Changes will be made in accordance with applicable law and any relevant contractual or privacy obligations.",
    "Continued use of these features following applicable updates will be subject to the revised Terms."],
];
// Linked from the profile photo upload hint.
const photoSection = sections.findIndex(([t]) => t === "User-Generated Content and Profile Information");

export default function Terms() {
  return (
    <>
      <ContentHero eyebrow="Policies" title="Terms and Conditions" blurb={`XOXO Travel · Effective ${terms.updated} · Last updated ${terms.updated}`} />
      <div className="container-x">
        <Block className="pb-14">
          <Prose>
            {sections.map(([title, ...parts], i) => (
              <section key={title} id={i === photoSection ? "profile-photos" : undefined} className="scroll-mt-24 space-y-4">
                <h2>{i + 1}. {title}</h2>
                {parts.map((p, j) => Array.isArray(p)
                  ? <ul key={j}>{p.map((li) => <li key={li}>{li}</li>)}</ul>
                  : <p key={j}>{p}</p>)}
              </section>
            ))}
            <p>Thank you for choosing XOXO Travel. We look forward to making your travel experiences memorable.</p>
          </Prose>
        </Block>
      </div>
    </>
  );
}
