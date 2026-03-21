import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms & Conditions | KO Edmonton Plumbing & Heating",
  description:
    "General terms and conditions for KO Edmonton Plumbing and Heating Ltd. Please read carefully before engaging our services.",
};

export default function TermsPage() {
  return (
    <main>
      <div className="bg-primary text-primary-foreground py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
            Terms &amp; Conditions
          </h1>
          <p className="opacity-80">
            KO Edmonton Plumbing and Heating Ltd — General Terms and Conditions
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-muted/40 border rounded-xl p-5 mb-10 text-sm text-muted-foreground leading-relaxed">
          Please read the following clauses carefully as they tell you everything you need to know about the agreement you will enter into in respect of KO Edmonton Plumbing and Heating Ltd. In all clauses, <strong className="text-foreground">&ldquo;the company&rdquo;</strong> refers to KO Edmonton Plumbing and Heating Ltd. If you are uncertain as to your rights under them or you want any explanation about them, please{" "}
          <Link href="/contact" className="text-primary hover:underline underline-offset-4 font-medium">
            contact us
          </Link>.
        </div>

        <div className="flex flex-col gap-8">
          <Clause number={2}>
            The company has quoted the cost of installing central heating and/or plumbing equipment that meets the requirements of your home. Once you have accepted this quotation in accordance with below, the company undertakes to carry out all the works necessary to complete the work described in your specification and this quotation subject to the conditions contained in this agreement.
          </Clause>

          <Clause number={3}>
            If you require a particular date for the works to be carried out, the company will do all that it reasonably can to meet the dates given for the installation. The company also understands that there might be instances when a date for installation cannot be met by you, and as a result no party shall be liable for costs or able to cancel this agreement. In case of unforeseen circumstances, beyond reasonable control of the company or you, the company will contact you and agree an alternative date.
          </Clause>

          <Clause number={4}>
            The company will carry out the whole of the work specified in this quotation at the price quoted during normal hours, which are between 8am and 10.00pm Monday to Sunday. Any variations or additions requested by you will be subject to an additional charge and if the company is delayed or prevented from installing by the agreed date due to delay or default on your part, the company may on written notice to you add to the charges at a reasonable sum in respect of any additional costs incurred.
          </Clause>

          <Clause number={5}>
            You shall at your own expense obtain all necessary consents for the installation of the works, including (without limitation) building regulations and planning consents, consents from neighbours and mortgagees.
          </Clause>

          <Clause number={6}>
            If you are a tenant, you may need your landlord&apos;s permission for an installation to be carried out. The company will assume such permission has been granted and shall have no liability for any loss or damage arising from failure to obtain such permission.
          </Clause>

          <Clause number={7}>
            You will provide reasonable access to enable installations to be completed. You will also be required to provide the necessary service utilities for installation at no charge.
          </Clause>

          <Clause number={8}>
            Your order as accepted subject to the condition that there must be an adequate gas supply to the dwelling prior to the commencement of the work. Without prejudice to the company&apos;s rights where such supply is not laid to enable work to commence, the company may cancel the contract and shall not have any liability for any costs, loss or damage arising from such cancellation. In certain circumstances the size of the existing gas rate cannot always be determined. If a new gas line/supply is required, the company may at its discretion supply the same at a further additional cost.
          </Clause>

          <Clause number={9}>
            The prices specified in this agreement do not include the price of removing any dangerous waste materials such as asbestos found when carrying out the installation. If during the execution of the works, asbestos is encountered, the company reserves the right to withdraw its installation staff immediately until the site is made safe. The cost of removing asbestos is not included within the price. However, the company upon request of the customer will provide a cost for removing the same.
          </Clause>

          <Clause number={10}>
            Where the company needs to connect new equipment to your existing plumbing or heating system, it will not accept liability for the cost of repairing or replacing parts of your existing system, which subsequently develops faults. In certain situations the company may charge for visits made to your home by the company&apos;s engineer if your system is faulty or has developed a fault after the installation has been conducted.
          </Clause>

          <Clause number={11}>
            KO Edmonton Plumbing and Heating Ltd accepts no responsibility for any existing installations that are present. This relates in particular but not only to any pipework, radiators and radiator valves, heating valves, pumps, shower pumps, electrical controls and/or bathroom / WC services that might be affected as a result of a conversion from a tank fed system to a sealed system or from power flushing of pipework and radiators.
          </Clause>

          <Clause number={12}>
            The warranty for a boiler and or cylinder will be covered by the manufacturers as agreed in the quotation. The warranty only applies to the boiler. It does not apply to any existing parts of the system. All other works carried out by KO Edmonton Plumbing and Heating Ltd (parts and labour) are guaranteed for 2 years. However, any existing components or pipework not changed are not included within this guarantee. Furthermore, all boilers need to be serviced annually to remain under manufacturer&apos;s warranty.
          </Clause>

          <Clause number={13}>
            The company accepts no liability for the removal of any carpets, linoleum and special types of flooring, e.g. tongue and grooved, parquet, hard wood or tiled floors in order to carry out the installation, except in circumstances where the company has been negligent.
          </Clause>

          <Clause number={14}>
            The company will take all reasonable care to carry out the installation. However, you accept that the installation including removing or destroying existing fixtures or fittings may cause damage to your decorations and fittings in your home. It is anticipated that certain areas in your home may need redecoration following completion of the works, and the company will not be responsible for this.
          </Clause>

          <Clause number={15}>
            All KO Edmonton Plumbing and Heating Ltd employees and agents are insured against loss or injury through their negligence.
          </Clause>

          <Clause number={16}>
            The company shall not have any liability for any failure to perform its obligations under any quotation if it is prevented from doing so by any cause reasonably beyond its control; including without limitation: adverse weather conditions, fire, accident or war, a failure or delay attributable to any electricity, water or gas network, the act or omission of any party for whom the company is not responsible.
          </Clause>

          <Clause number={17} title="Limitation of Liability">
            <p className="mb-3">The company will not be liable under this agreement for any loss or damage caused by the company or its employees or agents in circumstances where:</p>
            <SubClause number="17.1">There is no breach or illegal duty of care owed to you by the company or by any of the company&apos;s employees or agents.</SubClause>
            <SubClause number="17.2">Such loss or damage is not a reasonably foreseeable result of any such breach.</SubClause>
            <SubClause number="17.3">Any increase in loss or damage resulting from breach by you of any term of this contract.</SubClause>
          </Clause>

          <Clause number={18}>
            The company does not exclude any liability for loss of or damage to property directly resulting from the company&apos;s breach of the agreement, but the company&apos;s liability for such loss or damage shall be limited to those losses which are of a foreseeable consequence of the breach in respect of any one incident or series of incidents whether related or unrelated in any period of twenty-four months.
          </Clause>

          <Clause number={19}>
            To complete your installation the company will use its authorised employees or agents. All contractors are approved by the company, are qualified and Gas Safe registered, and are chosen carefully to carry out high standards of workmanship.
          </Clause>

          <Clause number={20} title="Standard Charges">
            <p className="mb-4">All charges will be clearly laid out within our quotation. In situations when a quotation has not and/or cannot be provided (e.g. immediate or emergency works), then our normal charges apply and are as follows:</p>
            <div className="flex flex-col gap-3">
              <SubClause number="20.1"><strong>Hourly rate:</strong> £75 per hour (or any part thereof) plus any additional travel and parking charges. Emergency call out, evening, weekend and bank holiday rates may vary.</SubClause>
              <SubClause number="20.2"><strong>Material charges:</strong> These will be applied for the supply of any parts and materials necessary beyond those quoted, and any such charges will be identified on the final invoice.</SubClause>
              <SubClause number="20.3"><strong>Troubleshooting:</strong> Where the customer has requested troubleshooting only (not to carry out the work), our standard hourly rate plus any additional travel charges will apply.</SubClause>
              <SubClause number="20.4"><strong>Boiler and heating servicing:</strong> The cost of a standard service is £95 plus VAT, plus any additional travel and parking charges. Please note, this is a service and not a repair.</SubClause>
              <SubClause number="20.5"><strong>Landlord Certificates:</strong> The cost of a landlord certificate is £75 plus VAT (plus any other additional travel and parking charges).</SubClause>
              <SubClause number="20.6"><strong>Full strip down service:</strong> For most boilers, a full strip down service is required to comply with manufacturers&apos; instructions. The cost of this is £150 plus VAT.</SubClause>
              <SubClause number="20.7"><strong>Additional travel and parking charges:</strong> These will be added to the invoice to cover parking, congestion and ULEZ charges, as applicable.</SubClause>
              <SubClause number="20.8"><strong>Parking permits:</strong> It is the responsibility of the home owner, tenant or agent to provide a parking permit or to register our van with the local authority for parking, wherever possible.</SubClause>
              <SubClause number="20.9"><strong>Call backs:</strong> Should you feel there is an issue with our work, we will be happy to return and rectify it at no cost. However, if the problem is unrelated to the work carried out by KO Edmonton Plumbing and Heating Ltd, our standard charges shall apply.</SubClause>
              <SubClause number="20.10">All of our estimates and quotations are free and without obligation.</SubClause>
              <SubClause number="20.11">All prices quoted exclude VAT @ 20%.</SubClause>
            </div>
          </Clause>

          <Clause number={21} title="Acceptance of Quotation">
            Acceptance of quotation can be made by electronic email to{" "}
            <a href="mailto:bookings@plumberedmonton.co.uk" className="text-primary hover:underline underline-offset-4">
              bookings@plumberedmonton.co.uk
            </a>{" "}
            or by letter to KO Edmonton Plumbing and Heating Ltd, 82 Galahad Rd, London N9 9WL.
          </Clause>

          <Clause number={22}>
            Where an order includes customised items these items will be non-refundable once the order is placed with us, and should you cancel your order with us the cost of any custom items shall still be payable in full. Where a previously accepted order is cancelled with less than 7 days notice we reserve the right to still invoice you for any items that are priced at £700 or greater.
          </Clause>

          <Clause number={23} title="Payment">
            <p className="mb-4">Payment is to be made by BACS (preferred) or by cash on the day or by cheque. Cheques should be made payable to KO Edmonton Plumbing and Heating Ltd.</p>
            <div className="flex flex-col gap-3">
              <SubClause number="23.1">Title in the goods will not pass to the Buyer but shall be retained pending payment in full of the price.</SubClause>
              <SubClause number="23.2">For the purposes specified above, the Seller or any of their agents or authorised representatives shall be entitled at any reasonable time during normal working hours to enter without notice onto any premises where the goods or any part of the goods are installed, stored or kept.</SubClause>
              <SubClause number="23.3">The Seller shall also be entitled to seek an injunction to prevent the Buyer from selling, transferring or otherwise disposing of the goods.</SubClause>
            </div>
          </Clause>

          <Clause number={24}>
            For all projects where stage payment terms apply, payment MUST be paid within 7 days of each stage completion. Failure to do so will instigate legal proceedings.
          </Clause>

          <Clause number={25}>
            In the event of any alleged minor defects the customer shall not be entitled to withhold more than 5% or £250 (whichever is greater) of the balance due.
          </Clause>

          <Clause number={26}>
            Once the company has corrected the minor defect as outlined in clause 25, the withheld amount (5% or £250) must be paid in full.
          </Clause>

          <Clause number={27}>
            Where payments are not made on the due date as per the above clauses, the company will charge daily interest on late payments at a rate of 8% above the base lending rate of Lloyds TSB Bank plc. If you make payment and it is subsequently stopped, declined or returned by the bank for any reason, the company will charge you administration costs.
          </Clause>

          <Clause number={28}>
            You will be sent an invoice for payment within seven days of installation completion. Failure to make payment within specific time periods as outlined within the quotation and/or the Terms and Conditions will instigate legal proceedings to commence. These will be carried out by a registered legal firm and all proceedings will be governed in accordance with English Law.
          </Clause>

          <Clause number={29} title="Guarantee">
            <p className="mb-4">The company shall provide a free guarantee for the period of two years. This applies to workmanship only and not to parts (which typically come with a one year manufacturer&apos;s warranty except for boilers). The above warranty is subject to the following conditions:</p>
            <div className="flex flex-col gap-3">
              <SubClause number="29.1">The fault is not due to your existing radiators and/or pipework, valves, pumps or boiler.</SubClause>
              <SubClause number="29.2">The work carried out has been properly kept, used, serviced and maintained in strict accordance with the manufacturers&apos; or the company&apos;s instructions and has not been modified except with the company&apos;s consent.</SubClause>
              <SubClause number="29.3">The fault is not due to accidental or wilful damage, fair wear and tear, interference with or maintenance work by a third party.</SubClause>
              <SubClause number="29.4">The customer makes no further use of works after the defect had been or ought to have been discovered.</SubClause>
              <SubClause number="29.5">All free guarantee work will be carried out during normal working hours.</SubClause>
              <SubClause number="29.6">Nothing in these conditions will reduce your statutory rights relating to faulty or mis-described goods.</SubClause>
              <SubClause number="29.7">Where attendance of the company&apos;s engineer is needed for any purpose other than a scheduled maintenance visit, a charge for such attendance will be made and will need to be paid on the day of the engineer&apos;s visit.</SubClause>
            </div>
          </Clause>

          <Clause number={30}>
            After delivery of any goods from the company, you will be responsible for their safe keeping and you should make sure that you are adequately insured against loss or damage which may occur to those goods.
          </Clause>

          <Clause number={31}>
            This agreement is personal to you and not transferable without written authority from KO Edmonton Plumbing and Heating Ltd.
          </Clause>

          <div className="border-2 border-accent/30 bg-accent/5 rounded-xl p-6 mt-4">
            <h2 className="text-xl font-bold text-primary mb-3">Notice of Right to Cancel</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Following the Company&apos;s acceptance of your order, in accordance with terms above and in conjunction with the &ldquo;Cancellation of Contracts made in a Consumer&apos;s Home or Place of Work Regulations 2008&rdquo;, you are entitled to a <strong className="text-foreground">14 day cooling off period</strong> commencing from the date of the contract. You have a right to cancel the contract within this period (not if works have commenced) and this right can be exercised by delivering or sending a cancellation notice to:
            </p>
            <div className="mt-4 p-4 bg-background rounded-lg border text-sm">
              <p className="font-semibold text-foreground">KO Edmonton Plumbing and Heating Ltd</p>
              <p className="text-muted-foreground">82 Galahad Rd, London N9 9WL</p>
              <a href="mailto:bookings@plumberedmonton.co.uk" className="text-primary hover:underline underline-offset-4">
                bookings@plumberedmonton.co.uk
              </a>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mt-4">
              If you request cancellation at a later date, then unless we are in breach of contract we have the right to refuse or retain all or part of your deposit.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            Last updated: January 2025. These terms are governed by English Law.
          </p>
          <Link
            href="/contact"
            className="text-sm text-primary font-medium hover:underline underline-offset-4"
          >
            Questions? Contact us →
          </Link>
        </div>
      </div>
    </main>
  );
}

function Clause({
  number,
  title,
  children,
}: {
  number: number;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <div className="shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-sm mt-0.5">
        {number}
      </div>
      <div className="flex-1 pt-0.5">
        {title && (
          <h2 className="font-semibold text-foreground mb-1.5">{title}</h2>
        )}
        <div className="text-sm text-muted-foreground leading-relaxed">{children}</div>
      </div>
    </div>
  );
}

function SubClause({
  number,
  children,
}: {
  number: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-3 pl-2">
      <span className="shrink-0 text-xs font-semibold text-primary/70 mt-0.5 w-10">{number}</span>
      <p className="text-sm text-muted-foreground leading-relaxed">{children}</p>
    </div>
  );
}
