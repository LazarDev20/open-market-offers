import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE } from "@/lib/site";

const articles: Record<string, {
  tag: string;
  date: string;
  readTime: string;
  title: string;
  intro: string;
  content: React.ReactNode;
}> = {
  "inherited-home-california": {
    tag: "Inherited Homes",
    date: "September 5, 2026",
    readTime: "6 min read",
    title: "Inherited a Home in California? Read This Before You Do Anything.",
    intro:
      "Inheriting a property sounds like a gift — but for most families, it quickly becomes a source of stress, confusion, and unexpected costs. Here's what most people don't know before they make a decision they can't take back.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>Every week we speak with Southern California families who inherited a home and didn't know where to start. The calls usually begin the same way: "We just lost someone we love, and now we have this house, and we have no idea what to do."</p>
        <p>If that's where you are right now, this article is for you. No pressure, no pitch — just the information you need to make a clear-headed decision.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Your property taxes may change</h2>
        <p>Under California's Proposition 19, most inherited properties no longer qualify for the parent-child property tax exclusion. Unless you plan to use the home as your primary residence within one year, the property will be reassessed at current market value. In high-appreciation markets like Los Angeles, Orange County, and San Diego, this can mean a significant increase in annual property taxes.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Carrying costs start immediately</h2>
        <p>Even if the home sits vacant, you are financially responsible from the day you inherit it — insurance, utilities, maintenance, property taxes, and HOA fees if applicable. On a typical Southern California home, these carrying costs can run $1,500–$3,000 per month or more. Every month you delay a decision is money out of your pocket.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Multiple heirs means multiple decisions</h2>
        <p>When a property passes to more than one person, every major decision requires agreement from all parties. One heir may want to sell quickly. Another may want to rent. A third may want to move in. Without a clear agreement, these situations can drag on for months — costing everyone involved while the property sits idle.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The timeline depends on how the estate was set up</h2>
        <p>If your loved one had a <strong className="font-medium text-gray-900">living trust</strong> in place, the transfer of property can happen relatively quickly and privately — often within weeks. A trust bypasses the probate court process entirely.</p>
        <p>If the estate needs to go through <strong className="font-medium text-gray-900">probate court</strong>, the timeline varies based on the complexity of the estate, court schedules, and whether all parties are in agreement. Knowing where you stand early gives you more options, not fewer. An estate attorney can assess your specific situation in a single consultation.</p>
        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">You don't have to figure this out alone.</h4>
          <p className="text-gray-600 text-sm mb-4">We've helped Southern California families navigate inherited properties through all kinds of situations. Whether you're ready to move quickly or still sorting through the details, we'll walk you through your options with real numbers and zero obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Your three main options</h2>
        <p><strong className="font-medium text-gray-900">Sell the home.</strong> The most straightforward path for most families. You can sell for cash — which closes quickly and requires no repairs — or list on the open market to maximize your sale price. We show you both options with real numbers.</p>
        <p><strong className="font-medium text-gray-900">Rent the property.</strong> If the home carries sentimental value or you believe rents will continue to rise, holding and renting is an option. Be aware of California's tenant protection laws, which are among the strongest in the nation.</p>
        <p><strong className="font-medium text-gray-900">Move in.</strong> If you plan to use the home as your primary residence, moving in within one year may qualify you for a partial Prop 19 exclusion on property taxes. Consult a CPA who specializes in California real estate tax before making this decision.</p>
        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal, tax, or financial advice. Please consult a licensed California estate attorney and CPA regarding your specific situation. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
  "divorce-home-california": {
    tag: "Divorce",
    date: "September 9, 2026",
    readTime: "7 min read",
    title: "Going Through a Divorce in California? Here's What Happens to Your Home.",
    intro:
      "California is a community property state — which means the family home is almost always split 50/50. But there are automatic restraining orders, tax timing issues, and three distinct paths forward that every divorcing couple needs to understand before making a move.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>The family home is almost always the largest asset in a divorce. In Southern California — where the average home value sits near $920,000 — how you handle it can mean the difference of tens of thousands of dollars for both parties.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Your home is community property</h2>
        <p>In California, a home purchased during the marriage is typically owned equally by both spouses — regardless of whose name is on the mortgage or deed. Under Family Code §2550, the equity is generally divided 50/50. Neither spouse can unilaterally decide what happens to the home.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">You can't sell it on your own once a petition is filed</h2>
        <p>The moment a divorce petition is filed in California, Automatic Temporary Restraining Orders (ATROs) take effect automatically under Family Code §2040. Neither spouse can sell, transfer, encumber, or refinance the property without written consent from both parties or a court order. These orders remain in effect until a judgment of dissolution is entered.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Your three options for the home</h2>
        <p><strong className="font-medium text-gray-900">Sell together and split the proceeds.</strong> The cleanest and most common path. Both spouses agree to sell, and the net proceeds are divided according to the settlement agreement.</p>
        <p><strong className="font-medium text-gray-900">One spouse buys the other out.</strong> One spouse keeps the home by refinancing into a solo loan and paying the other their share of the equity. Given current rates of 6.5–6.8%, lenders typically require debt-to-income ratios below 43%.</p>
        <p><strong className="font-medium text-gray-900">Co-own past judgment.</strong> Both parties continue co-owning under a written agreement — often used when minor children are involved. Requires a clear, legally binding agreement on costs and an eventual exit timeline.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Timing the sale affects your taxes</h2>
        <p>Selling before the divorce is finalized often yields the best tax outcome. A married couple filing jointly can exclude up to $500,000 in capital gains. After divorce, each individual can only exclude $250,000. In high-appreciation SoCal markets where gains regularly exceed $500,000, timing matters significantly.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The commission question</h2>
        <p>Average California agent commission is 5.03% as of 2026. On a home near the LA median of $920,000, that's over $46,000 coming out of what two people are already dividing. A direct cash offer eliminates commission entirely and closes in days rather than months.</p>
        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">We work with both parties — and their attorneys.</h4>
          <p className="text-gray-600 text-sm mb-4">A divorce sale is not a typical real estate transaction. We can step in as a neutral solution — a direct cash offer that both parties can agree on quickly, or licensed agent representation to maximize the sale price. Everything handled with complete discretion.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal, tax, or financial advice. Please consult a licensed California family law attorney and CPA regarding your specific situation. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
  "fair-price-home": {
    tag: "Seller Tips",
    date: "September 7, 2026",
    readTime: "5 min read",
    title: "How Do I Know If I'm Getting a Fair Price for My Home?",
    intro:
      "The asking price is not the same as what you actually walk away with. Most Southern California sellers don't learn this until it's too late. Here's how to calculate your real net number before you sign anything.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>One of the most Googled real estate questions in Southern California right now is: "How do I know if I'm getting a fair offer on my house?" It's exactly the right question — and most sellers don't get a straight answer until after they've already committed to a path.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The asking price vs. your net proceeds</h2>
        <p>Every seller focuses on the sale price. The number that actually matters is your net proceeds — what lands in your bank account after every cost is subtracted. These two numbers can be dramatically different.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The costs most sellers underestimate</h2>
        <p><strong className="font-medium text-gray-900">Agent commissions.</strong> Still averaging 5.03% in California as of 2026. On a $900,000 home, that's $45,270 — before you've paid a single closing cost.</p>
        <p><strong className="font-medium text-gray-900">Closing costs.</strong> Title insurance, escrow fees, transfer taxes, and prorated property taxes typically run 1–3% of the sale price. On a $900K home, add another $9,000–$27,000.</p>
        <p><strong className="font-medium text-gray-900">Pre-sale repairs and preparation.</strong> Buyers today expect move-in ready homes. Staging, photography, and addressing deferred maintenance come out of your pocket first — before any offer arrives.</p>
        <p><strong className="font-medium text-gray-900">Carrying costs while it sits.</strong> Your mortgage, insurance, HOA, and utilities don't stop while your home is on the market. In some SoCal neighborhoods, average days on market has stretched to 60–90 days. At $3,000–$5,000 per month, that's real money.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The comparison every seller should run</h2>
        <p>Before you commit to any path, you should know your net number under each scenario side by side — traditional listing, cash offer, and reduced-commission listing. When you run those numbers honestly, the "higher" sale price from a traditional listing doesn't always produce the highest net proceeds.</p>
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">How to verify any offer is fair</h2>
        <p>Ask for a comparative market analysis (CMA) showing recent sales of comparable homes within one mile, sold in the last 90 days. Price per square foot is your most reliable benchmark. Any offer within 85–95% of a well-supported CMA value is within normal range for an as-is, fast-close transaction.</p>
        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">Get your real numbers — both options, side by side.</h4>
          <p className="text-gray-600 text-sm mb-4">We show every seller exactly what they'd net from a direct cash offer and what listing on the open market would realistically return — with actual comparable sales, not estimates. No obligation, no pressure.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>
        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal, tax, or financial advice. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "tired-landlord-socal": {
    tag: "Tired Landlords",
    date: "September 14, 2026",
    readTime: "8 min read",
    title: "Done Being a Landlord? What Southern California Rental Property Owners Need to Know Before Selling",
    intro:
      "If you own a rental property in Southern California and you're thinking about selling, this covers what you actually need to know — the tenant laws, the tax exposure, and your real options.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>If you own a rental property in Southern California and you're thinking about selling, this article covers what you actually need to know — the tenant laws, the tax exposure, and your real options. No generalizations.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">You can sell with a tenant in place — but you can't just tell them to leave</h2>
        <p>California law allows you to sell a rental property with tenants still living there. The lease automatically transfers to the new buyer, who becomes the new landlord and must honor the existing agreement.</p>
        <p>What catches most landlords off guard: under AB 1482, the state's Tenant Protection Act, "intent to sell" is not a recognized just cause for eviction. You cannot terminate a tenancy simply because you want to sell.</p>
        <p>For month-to-month tenants, the buyer can eventually end the tenancy, but California law requires proper notice — 30 days if the tenant has lived there less than a year, or 60 days if more than a year. For fixed-term leases, tenants are entitled to stay until the lease expires, even after the property changes hands.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The AB 1482 question every SoCal landlord needs to answer</h2>
        <p>AB 1482 limits annual rent increases to 5% plus the applicable regional Consumer Price Index, up to a maximum of 10% in any 12-month period. For the 2025–26 period, the allowed increase is 7.7%.</p>
        <p>Most single-family homes and condos are exempt from these rules if they aren't owned by a corporation or REIT — provided you gave the tenant the required legal notice when they moved in. The single-family exemption is not automatic. You must have given the required written notice to your tenant at the start of tenancy or within 90 days of the law applying to the tenancy. If you didn't, your property may be treated as covered regardless of its type.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The relocation payment requirement</h2>
        <p>If you are terminating a tenancy for a no-fault reason — including owner move-in — California requires relocation assistance equal to one month of the tenant's rent, paid within 15 calendar days of serving the termination notice, or written confirmation that no rent is due for the last month. This is not optional and is not negotiable. Factor it into your exit math before you make any decisions.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Selling occupied vs. vacant — the real numbers</h2>
        <p>For a $700,000 rental property, a traditional vacant sale — after tenant exit, turn costs of $5,000–$15,000, four to six months of vacancy carrying costs, and a 6% commission — nets roughly $628,000–$645,000 with a realistic timeline of seven to ten months.</p>
        <p>A cash sale of the same property occupied, at a 10% discount to the vacant comparable, nets roughly $592,000 and closes in 30 to 60 days. The occupied cash sale nets less on paper — but eliminates months of vacancy carrying costs, tenant coordination risk, and the uncertainty of a traditional escrow.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The tax exposure most landlords underestimate</h2>
        <p>California taxes capital gains on rental property sales as ordinary income. There is no separate state capital gains rate and no holding-period discount. A property held two years and a property held twenty years face the same California rate — from 1% up to 13.3%, with a 1% surcharge pushing the effective top rate to 13.3% for incomes above $1 million.</p>
        <p>Combined with federal long-term capital gains rates of 0%, 15%, or 20%, and the 3.8% Net Investment Income Tax, effective combined rates can exceed 35%. Depreciation recapture adds another layer — the IRS taxes all depreciation claimed during ownership at up to 25%, and California then taxes that recaptured depreciation as ordinary income at your applicable state rate. Run these numbers with a CPA before you list.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The 1031 exchange option</h2>
        <p>If your goal is to exit this property but keep the capital working, a 1031 exchange defers your capital gains tax by rolling proceeds into a qualifying replacement property. Four requirements must be met without exception: identify the replacement property within 45 days of closing, close on the replacement within 180 days, reinvest all net proceeds, and use a qualified intermediary to hold funds between transactions. Missing either deadline cancels the exchange entirely with no extensions.</p>
        <p>One rule that catches California investors off guard: if the replacement property is located outside California, the state still tracks the original deferred gain under Revenue and Taxation Code Section 18032. When that out-of-state property eventually sells, California collects its portion — even if you've relocated to another state years earlier.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Your practical options as a SoCal landlord looking to exit</h2>
        <p><strong className="font-medium text-gray-900">Sell occupied to a cash buyer.</strong> Fastest path. No vacancy period, no turn costs, no showings. You close on a timeline you choose. The trade-off is price — expect a discount to vacant market value.</p>
        <p><strong className="font-medium text-gray-900">Negotiate a tenant buyout.</strong> Offer the tenant a lump sum to vacate voluntarily. This is legal, common, and often faster than a formal notice process. Consult an attorney on an appropriate figure for your situation.</p>
        <p><strong className="font-medium text-gray-900">Wait for the lease to expire, then sell vacant.</strong> Maximum sale price, maximum timeline. Factor in months of carrying costs and the risk that market conditions change before you close.</p>
        <p><strong className="font-medium text-gray-900">Sell with a licensed agent.</strong> If your property is vacant or the tenant is cooperative, listing on the open market can maximize your return. Your agent needs specific experience with tenant-occupied sales in California.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">We work with SoCal landlords in all of these situations.</h4>
          <p className="text-gray-600 text-sm mb-4">We can make a direct cash offer on your rental as-is, with or without tenants, or help you evaluate what listing on the open market would realistically net you. We give you both numbers honestly so you can make the decision that fits your situation. No obligation, no pressure.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal, tax, or financial advice. California landlord-tenant law is complex and changes frequently. Consult a licensed California attorney and CPA before making any decisions about selling rental property. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "how-to-stop-foreclosure-socal": {
    tag: "Foreclosure",
    date: "September 15, 2026",
    readTime: "7 min read",
    title: "How to Stop Foreclosure in Southern California — Your Real Options in 2026",
    intro:
      "If you've missed mortgage payments or received a Notice of Default on your Southern California home, you have more options than most people realize — but the window to act closes faster than you think.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>If you've missed mortgage payments or received a Notice of Default on your Southern California home, you have more options than most people realize — but the window to act closes faster than you think. This article explains exactly where you are in the process and what you can actually do about it.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">California is a non-judicial foreclosure state</h2>
        <p>Your lender does not need a judge's approval to take your home. The entire process runs on a strict, codified timeline under California Civil Code §2924 — and once certain documents are recorded with your county recorder's office, it becomes extremely difficult to reverse course. The process from the first missed payment to the auction of your home typically takes five to eight months. Most California homeowners in default still carry meaningful equity, which means you likely have options that don't involve losing everything.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The exact timeline — what happens and when</h2>
        <p><strong className="font-medium text-gray-900">Day 1–90: Missed payments.</strong> Once you miss a payment, your lender will contact you within 36 days with loss mitigation options. Under the California Homeowner Bill of Rights (HBOR), your lender must assign you a single point of contact. This is your most valuable window — loss mitigation is far easier to negotiate before any formal foreclosure activity is recorded.</p>
        <p><strong className="font-medium text-gray-900">Day 90–120: Notice of Default (NOD) recorded.</strong> After roughly three to four missed payments, the lender records a Notice of Default with your county recorder's office. This is now a public record — your name, property address, and outstanding debt are searchable. After the NOD is recorded, California Civil Code Section 2924 gives you a 90-day reinstatement period to cure the default by paying what you owe in missed payments, late fees, and legal costs.</p>
        <p><strong className="font-medium text-gray-900">After the 90-day cure period: Notice of Trustee Sale (NOTS).</strong> If you don't reinstate the loan, the lender can record a Notice of Trustee Sale setting the auction date at least 21 days out. The statutory minimum from a recorded NOD to a completed sale is roughly 111 days — and in practice often longer.</p>
        <p><strong className="font-medium text-gray-900">AB 2424.</strong> California's Assembly Bill 2424, signed in 2024, gives homeowners an additional 45-day postponement window under specific conditions. Consult a HUD-approved housing counselor or California real estate attorney to determine whether it applies to your situation.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Your options — what you can actually do</h2>
        <p><strong className="font-medium text-gray-900">Reinstatement.</strong> Pay everything you owe — missed payments, late fees, and legal costs — in full before the 90-day cure period ends. This is the cleanest resolution but requires a lump sum most homeowners in default don't have.</p>
        <p><strong className="font-medium text-gray-900">Loan modification.</strong> Request a modification to change the terms of your mortgage — reduced interest rate, extended term, or adding missed payments to the end of the loan. Under HBOR, your lender cannot pursue foreclosure while a complete loan modification application is pending. This is called dual-tracking and it is illegal in California. Apply directly through your lender's loss mitigation department. In California, charging a homeowner an upfront fee for loan modification or foreclosure consulting is generally illegal.</p>
        <p><strong className="font-medium text-gray-900">Forbearance.</strong> A forbearance agreement pauses or reduces your payments temporarily. This is typically used for short-term hardship. Forbearance does not erase what you owe — it defers it — so understand the repayment terms before agreeing.</p>
        <p><strong className="font-medium text-gray-900">Selling the property.</strong> If you have equity — and most Southern California homeowners do — selling before the trustee's sale is often the best financial outcome. A sale pays off the mortgage, stops the foreclosure, protects your credit, and puts any remaining equity in your pocket. If your home needs significant repairs, a cash sale as-is eliminates the time and cost of renovation in an already compressed timeline.</p>
        <p><strong className="font-medium text-gray-900">Bankruptcy.</strong> Filing Chapter 13 triggers an automatic stay that immediately halts foreclosure. Chapter 13 lets you restructure debt and catch up on missed payments over three to five years. Consult a bankruptcy attorney — not a foreclosure rescue company — before pursuing this option.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What not to do</h2>
        <p>Do not ignore your lender — avoiding calls forfeits options that require communication. Do not pay an upfront fee to any company offering foreclosure rescue services. Do not quitclaim your home to a stranger in exchange for a promise to save it — this is a common scam. Do not let the home go to auction if you have equity. An auction almost always produces a lower return than a controlled sale.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The one thing that determines your outcome</h2>
        <p>Every homeowner who successfully navigates a foreclosure has one thing in common — they acted before the deadlines, not after. If you've received a Notice of Default or are behind on payments, contact a HUD-approved housing counselor at no cost, or call us. We can tell you honestly whether a cash sale makes sense for your situation — and if it doesn't, we'll tell you that too.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">We'll give you an honest answer — not a pitch.</h4>
          <p className="text-gray-600 text-sm mb-4">We work with Southern California homeowners in foreclosure every week. Cash offer, listing, or just pointing you in the right direction — we tell you what actually makes sense for your situation. Confidential and no obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal or financial advice. California foreclosure law is complex and fact-specific. Consult a licensed California attorney or HUD-approved housing counselor regarding your specific situation. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "selling-california-property-out-of-state": {
    tag: "Out-of-State Owners",
    date: "September 15, 2026",
    readTime: "6 min read",
    title: "Selling Your California Property From Out of State: What You Need to Know in 2026",
    intro:
      "If you own property in Southern California but live somewhere else, selling it is more manageable than most people expect. What you need is a clear understanding of California's specific rules for nonresident sellers, because several of them catch out-of-state owners off guard.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>The entire transaction can be handled remotely under California Civil Code 1633.1, which allows electronic signatures on real estate contracts. You do not need to fly out, attend a signing, or be physically present at any point.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">California will tax the gain regardless of where you live</h2>
        <p>Moving out of California does not end your California tax exposure on property you still own in the state. California taxes capital gains as ordinary income at rates up to 13.3 percent, and that tax applies to all real property located in California regardless of the seller's state of residence. If you moved to Texas, Nevada, or Florida to avoid California income tax, that strategy works for income you earn after you move. It does not eliminate California's claim on the gain from selling California real estate.</p>
        <p>For a married couple selling a rental property purchased for $800,000 in 2016 for $2.8 million in 2026, the total tax exposure, federal and California combined, can approach 37 percent on the gain. This number surprises most out-of-state sellers who assume they left California's tax system behind when they moved.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The 3.33 percent withholding rule</h2>
        <p>California requires withholding of 3.33 percent of the total sale price on most home sales by nonresident sellers. This withholding is handled through Form 593, filed by escrow at closing. The withheld amount is a prepayment of state income tax, not an extra tax. It gets credited back when you file your California nonresident tax return for the year of the sale.</p>
        <p>The standard Form 593 calculation is based on the full sale price, not your taxable gain. On a $900,000 sale, the standard withholding would be $29,970 held by escrow at closing. You can elect an alternative withholding calculation based on your estimated taxable gain rather than the full sale price. For 2026, the alternative method uses a rate of 12.3 percent against the estimated gain. For properties with a high sale price and a high adjusted basis, this election can significantly reduce the amount withheld at closing. Review this with a CPA before escrow closes.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">If you previously lived in the property</h2>
        <p>A former primary residence may still qualify for the Section 121 home sale exclusion after the owner moves away, up to $250,000 for single filers and $500,000 for married couples filing jointly. You must have owned the property for at least two of the five years before the sale, and used it as your primary residence for at least two of those five years. The two-year periods do not need to be consecutive.</p>
        <p>If you moved out more than three years ago, or if the property has been used as a rental since you left, you likely do not qualify for the full exclusion. Any period of rental use after January 1, 2009 reduces the exclusion proportionally. Consult a CPA before listing if you have any rental history on the property.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Selling with a tenant in place</h2>
        <p>Many out-of-state owners rent their California properties and face the question of whether to sell occupied or vacant. California law fully allows the sale of a tenant-occupied rental. The existing lease transfers to the new buyer, who becomes the new landlord. The tenant retains all rights under the lease and applicable just-cause protections under AB 1482.</p>
        <p>Selling to a cash buyer typically eliminates the need to manage tenant communication, showings, and inspection access from a distance. For landlords who live several states away, this simplicity often outweighs the potential price premium of a vacant listing.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">How the process actually works remotely</h2>
        <p>Every step of the California sale can be completed without physical presence. Listing agreements, disclosures, purchase contracts, and escrow instructions are all signed electronically. California's electronic signature law specifically covers real estate transactions.</p>
        <p>If you list on the open market, you need someone on the ground to manage access, inspections, and contractor coordination. Cash sales simplify this further. You review the offer, sign remotely, choose your closing date, and receive funds by wire. There are no showings, no inspections to manage, and no contractor calls.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The 1031 exchange warning for out-of-state sellers</h2>
        <p>If you have a 1031 exchange in mind and the replacement property is outside California, the state requires annual filing of Form FTB 3840 to track the deferred gain. When the out-of-state replacement property eventually sells, California collects its portion of the original deferred gain even if you have been out of the state for years. Missing the annual filing can trigger an assessment of the full deferred tax.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What to do before you list or accept any offer</h2>
        <p>Talk to a CPA who handles multi-state returns before you make any decisions. Understanding your actual liability, withholding options, and whether you qualify for any exclusion before the transaction closes gives you options. After the transaction closes, the options largely disappear.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">We handle out-of-state sales regularly.</h4>
          <p className="text-gray-600 text-sm mb-4">We work with property owners throughout the country who own Southern California real estate and need to sell without being here. Cash offer, listing, or just pointing you in the right direction, we handle everything remotely and respond to every inquiry personally.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal, tax, or financial advice. California tax law is complex and fact-specific. Consult a licensed California CPA or tax attorney before making any decisions about selling your California property. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "selling-home-unpermitted-work-socal": {
    tag: "Seller Tips",
    date: "September 15, 2026",
    readTime: "7 min read",
    title: "Selling a Home With Unpermitted Work in Southern California: What You Need to Know in 2026",
    intro:
      "Unpermitted work is more common in Southern California than most sellers expect. Sellers discover it at the worst possible time: during a buyer's inspection, after the appraiser flags a discrepancy, or when escrow is about to close.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>Unpermitted work is more common in Southern California than most sellers expect. Drive through any established neighborhood in the Inland Empire, Orange County, or Los Angeles and you will find garage conversions turned into bedrooms, patio covers enclosed into living rooms, room additions built onto the back of tract homes, and ADUs constructed without a building permit. Sellers discover this at the worst possible time: during a buyer's inspection, after the appraiser flags a discrepancy, or when escrow is about to close.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What qualifies as unpermitted work</h2>
        <p>In California, a building permit is required any time construction affects the structure or essential systems of a home, regardless of who did the work or when it was completed. Common examples include garage conversions, room additions, ADU construction, electrical panel upgrades, plumbing reroutes, HVAC installations, patio enclosures, new bathrooms, and converted carports. This applies even if the work was done by a previous owner years before you purchased the property.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">You are required to disclose it</h2>
        <p>There are no exceptions to this. California Civil Code Section 1102 requires sellers of one to four unit residential properties to complete a Transfer Disclosure Statement that includes a direct question about additions, alterations, and repairs made without permits. You answer based on your actual knowledge, including work done by prior owners if you know about it.</p>
        <p>Selling as-is does not change this. An as-is sale limits your repair obligations, not your disclosure obligations. These are two separate things. Knowingly failing to disclose unpermitted work is considered fraud under California law. In 2024, a California Court of Appeal decision held a seller liable for $63,000 in damages, not because the unpermitted bathroom addition was unsafe, but because the buyer had to obtain retroactive permits, pay penalty fees, and bring the work up to current code at significant cost.</p>
        <p>On the TDS, mark the relevant question yes and describe specifically what was done without permits, when it was done if you know, and who did the work if known. Vague disclosures do not protect you. Disclose before the appraisal is ordered. Once the appraiser flags unpermitted work in the report, the lender will typically condition loan approval on resolution, which can kill the deal or force a price reduction at a critical point in escrow.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">AB 968: The extra layer for recent owners</h2>
        <p>If you purchased the property within the last 18 months and are now selling, California Civil Code Section 1102.6h, added by AB 968 and effective July 1, 2024, requires additional disclosure. You must disclose all work performed by a contractor since you took title, including contractor names, contact information for contracts over $500, and copies of any permits pulled. This applies regardless of whether the work was permitted or not. Consult a California real estate attorney before listing if this applies to you.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What unpermitted work does to your sale</h2>
        <p>The financial impact shows up in three places.</p>
        <p><strong className="font-medium text-gray-900">Appraisal.</strong> Appraisers typically do not count unpermitted square footage toward the official market value. On a $900,000 home in Los Angeles, a 400 square foot unpermitted addition that gets excluded from the appraisal could mean a $100,000 or more reduction in appraised value. If the buyer is financing, the loan amount is based on the appraised value, not the purchase price.</p>
        <p><strong className="font-medium text-gray-900">Financing.</strong> Conventional lenders, FHA lenders, and VA lenders may refuse to approve a loan on a property with health or safety issues tied to unpermitted work. This significantly narrows your buyer pool to cash buyers or portfolio lenders who are comfortable with the condition.</p>
        <p><strong className="font-medium text-gray-900">Price.</strong> On the open market, the discount for unpermitted work typically runs 10 to 20 percent below comparable permitted homes. Cash investors typically demand 30 to 40 percent below market, plus a risk premium, to account for the cost and uncertainty of legalization.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Your three options as a seller</h2>
        <p><strong className="font-medium text-gray-900">Retroactive permitting.</strong> Hire a licensed contractor to pull permits, have the work inspected, and bring it up to current code before selling. This is the most straightforward path to a full buyer pool and full market value. The cost depends heavily on what was done and when. Work completed decades ago may require costly upgrades to meet 2026 standards before a final inspection can be passed. Retroactive permitting typically costs between $10,000 and $50,000 or more depending on the scope and jurisdiction.</p>
        <p><strong className="font-medium text-gray-900">Disclose and sell on the open market with adjusted pricing.</strong> Disclose the unpermitted work accurately on all required forms, price the property to reflect the condition, and market to buyers who are comfortable taking it on. Your buyer pool will be smaller, but this avoids the time and expense of retroactive permitting. The discount off full market value is typically 10 to 20 percent.</p>
        <p><strong className="font-medium text-gray-900">Sell as-is to a cash buyer.</strong> A cash buyer accepts the property in its current condition, unpermitted work included. This eliminates the appraisal problem, the lender problem, and the buyer pool problem. Cash buyers typically offer 30 to 40 percent below the market value of a fully permitted comparable home.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The one thing most sellers get wrong</h2>
        <p>The most common mistake is waiting until a buyer's inspector or the appraiser surfaces the unpermitted work. Sellers who identify and disclose unpermitted work upfront control the narrative, attract buyers who are already aware of the condition, and avoid the shock renegotiation that kills deals in escrow.</p>
        <p>If you are not sure what is permitted on your property, pull the building permit history from your county assessor or building department before you list. In Los Angeles County you can search at ladbs.org. In Orange County, search the county building permit portal. Comparing the permit history to what you see in the home tells you exactly what needs to be disclosed.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">We buy homes with unpermitted work regularly.</h4>
          <p className="text-gray-600 text-sm mb-4">Any condition, any situation, with or without tenants. We can also help you evaluate what listing on the open market would realistically net after accounting for the condition. We give you both numbers honestly and let you decide.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal advice. California real estate law and local permit requirements are complex and vary by jurisdiction. Consult a licensed California real estate attorney regarding your specific situation. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "is-now-a-good-time-to-sell-southern-california": {
    tag: "Market Update",
    date: "September 15, 2026",
    readTime: "6 min read",
    title: "Is Now a Good Time to Sell My Home in Southern California?",
    intro:
      "The honest answer depends on where your property is, what condition it is in, and what your personal situation requires. Here is what the current data actually shows.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>This is one of the most searched real estate questions in Southern California right now, and it deserves a straight answer rather than a pitch. The honest response is: it depends on where your property is, what condition it is in, and what your personal situation requires. Here is what the current data actually shows.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What the Southern California market looks like right now</h2>
        <p>As of September 2026, the California median home price sits at $904,640, according to the California Association of Realtors. That is up 0.4 percent year over year, down from a record high of $930,260 in May, but still near historically elevated levels. Southern California is not seeing sharp price declines. It is seeing stabilization after years of rapid appreciation.</p>
        <p>Homes in California are selling in an average of 42 to 50 days on market, which is well below the national average of 63 days. Properties are selling at 99.64 percent of their list price on average. Homes priced correctly are still selling close to asking, not sitting with repeated price reductions.</p>
        <p>Inventory remains a factor in your favor as a seller. There were 106,530 homes for sale statewide in August 2026, down 3.5 percent year over year. Fewer homes for sale means your property faces less direct competition if it is priced and presented correctly.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The market varies significantly by county and neighborhood</h2>
        <p>Southern California is not one market. It is dozens of micro-markets that behave differently from each other.</p>
        <p>Orange County inventory peaked at roughly 5,200 homes in early August 2026 and has been declining for five consecutive weeks as of September 2026. That tightening supply creates better conditions for sellers. Well-priced homes in desirable OC neighborhoods are still attracting one to two offers and closing quickly.</p>
        <p>The South Bay market in Los Angeles County shows homes selling at approximately 99.8 percent of list price as of September 2026, with roughly 3.4 months of supply. Sellers in high-demand communities like Manhattan Beach and Hermosa Beach are seeing modest appreciation, while areas like San Pedro require tighter pricing discipline.</p>
        <p>Ventura County is showing solid price growth and improved sales activity. The Inland Empire has some of the highest concentrations of buyer demand from first-time purchasers who have been priced out of coastal markets.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Mortgage rates and how they affect your sale</h2>
        <p>The 30-year fixed mortgage rate as of September 2026 sits at approximately 6.71 percent, according to Bankrate. This has reduced the pool of buyers who can qualify for larger loan amounts. What this means practically is that your buyer pool is more qualified than it was during the frenzy years, but smaller in total number. Buyers who are actively making offers in this rate environment have done the math and accepted current financing costs. They are not window shopping.</p>
        <p>California is projected to see approximately 274,400 existing home sales in 2026, with prices forecast to appreciate 2 to 4 percent for the year and inventory growth of 5 to 10 percent. More inventory coming to market means more competition for your listing if you wait.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The seasonal timing question</h2>
        <p>If you are asking about timing within the year, the data points to spring and early summer as the strongest window for maximum price. April is historically the fastest month to sell in California, with homes averaging 37 days on market. June tends to produce the highest sale prices.</p>
        <p>September and October offer a secondary opportunity. Inventory typically drops in September as summer listings expire, meaning fewer competing homes. The buyers active in fall tend to be motivated, including relocating professionals and buyers who want to close before year end for tax purposes.</p>
        <p>What most timing articles miss: the condition and pricing of your home will outperform any calendar advantage. A well-priced, well-prepared home listed in September will outperform an overpriced home listed in April. Every time.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Three situations where selling now makes sense</h2>
        <p>If you have a specific financial or life reason to sell, the current market in most Southern California counties supports doing so. Prices are near record highs. Inventory remains constrained enough to support competitive buyer interest on properly priced homes.</p>
        <p>It makes particular sense to sell now if you are carrying a property that is costing you money each month in taxes, insurance, maintenance, or mortgage payments. The opportunity cost of waiting for a better market is real, and there is no data that predicts a significant price surge on a specific timeline.</p>
        <p>It also makes sense if you are open to both options. Not every Southern California homeowner needs to list on the open market and wait 42 to 50 days. If a direct cash offer makes more sense for your timeline, condition, or situation, that option exists regardless of season or market conditions.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The one number to watch</h2>
        <p>Days on market in your specific ZIP code is the most reliable indicator of whether now is a good time to sell your home, not statewide averages. A home sitting 90 days in your neighborhood signals a soft local market. A home selling in under 21 days signals strong demand. Ask for that data before you list.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">We work with Southern California homeowners across all five counties.</h4>
          <p className="text-gray-600 text-sm mb-4">Whether you want to understand what your home would net in a traditional listing or whether a direct cash offer makes more sense for your situation, we give you both numbers honestly and let you decide. No cost, no obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only. Market conditions change frequently. Data sourced from Redfin, California Association of Realtors, Bankrate, and Orange County Real Estate Inc. as of September 2026. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "how-to-sell-hoarder-house-socal": {
    tag: "Seller Tips",
    date: "September 16, 2026",
    readTime: "6 min read",
    title: "How to Sell a Hoarder House in Southern California",
    intro:
      "Selling a home with severe clutter or hoarding conditions is one of the more emotionally and logistically complex situations a Southern California homeowner or family can face. Here is what California law requires, what your realistic options are, and how to think through the financial decision.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>Most people in this situation are dealing with a death in the family, a parent transitioning to care, or years of deferred decision-making catching up all at once. This article covers what California law requires, what your realistic options are, and how to think through the financial decision without pressure.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What California law requires you to disclose</h2>
        <p>California Civil Code Section 1102 requires all sellers of one to four unit residential properties to complete a Transfer Disclosure Statement disclosing known material defects. This obligation does not go away because the home has hoarding conditions, and it does not go away because you are selling as-is.</p>
        <p>California Civil Code Section 1102.1 explicitly states that delivery of a Transfer Disclosure Statement may not be waived in an as-is sale. Selling as-is means the buyer accepts the property in its current condition without requiring repairs. It does not mean you can skip disclosures.</p>
        <p>What you are required to disclose includes structural issues, water damage, mold, plumbing problems, pest damage, and any code violations you are aware of. You do not need to label the condition as hoarding on the disclosure form, but any known physical defects to the structure or systems that resulted from or were concealed by the clutter must be disclosed.</p>
        <p>Post-close litigation in California over undisclosed defects is common. A buyer who discovers structural damage, mold, or a rodent infestation after closing can and will pursue legal remedies. Document what you know and disclose it accurately before the sale closes.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The three paths available to you</h2>
        <p><strong className="font-medium text-gray-900">Full cleanout before listing.</strong> You hire a professional junk removal and remediation company to clear the property, address any damage uncovered during the cleanout, and bring the home to a condition that supports a traditional listing. This path opens your buyer pool to conventionally financed buyers, which typically produces the highest sale price. Professional cleanouts for severely hoarded properties in Southern California range from $3,000 to $25,000 or more depending on the volume of contents, access conditions, and what is discovered underneath. If structural repairs, mold remediation, or pest treatment are required after the cleanout, costs increase further. A full cleanout and repair process before listing realistically takes three to six months for a severely hoarded property.</p>
        <p><strong className="font-medium text-gray-900">Partial cleanout with disclosure.</strong> You clear enough of the property to allow access for inspections and showings, disclose the known condition accurately, and price to reflect the remaining work required. This path works when the clutter is the primary issue and the underlying structure is sound. It attracts experienced buyers who are comfortable taking on the remaining cleanup themselves, typically at a negotiated price reduction.</p>
        <p><strong className="font-medium text-gray-900">Sell as-is to a cash buyer.</strong> You sell the property in its current condition without any cleanout, repair, or preparation. This path closes in as little as 14 to 21 days, requires no out-of-pocket cost from you, and eliminates the logistics of coordinating a cleanout while managing an estate or family situation. Cash offers on severely hoarded properties in Southern California typically come in 20 to 40 percent below the property's as-remediated value, reflecting the buyer's cost and risk in taking on the condition.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The financial comparison most sellers do not run</h2>
        <p>The assumption that a full cleanout always produces better net proceeds is not always accurate. On a $750,000 as-remediated value property in Orange County, consider this comparison.</p>
        <p><strong className="font-medium text-gray-900">Full cleanout and traditional listing:</strong> $750,000 sale price, minus $15,000 cleanout, minus $30,000 in repairs discovered during cleanout, minus $45,000 in agent commission at 6 percent, minus $10,000 in closing costs, minus four to six months of carrying costs at $3,500 per month. Net result: roughly $628,000 to $636,000 after seven months.</p>
        <p><strong className="font-medium text-gray-900">As-is cash sale:</strong> $525,000 offer at a 30 percent discount to remediated value, minimal closing costs, closes in three weeks. Net result: approximately $518,000 after three weeks with no out-of-pocket expense.</p>
        <p>The gap between those two outcomes is real but narrower than most people assume. For families managing an estate from out of state, or for sellers who cannot coordinate a cleanout, the as-is path often makes more practical sense than the numbers alone suggest.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">If the property is in probate</h2>
        <p>If the home belonged to someone who passed away without a trust, you will need legal authority to sell before a transaction can close. In California, the Independent Administration of Estates Act allows an executor or administrator to sell property without court confirmation in many cases, which can significantly speed up the timeline. Consult a California probate attorney before entering into any sale agreement to confirm your authority to sell.</p>
        <p>Cash buyers are generally familiar with probate timelines and can structure transactions around them. Most conventionally financed buyers cannot.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What to do first</h2>
        <p>Before you contact any buyer, investor, or real estate agent, pull the building permit history on the property from your county building department. In Los Angeles County, search at ladbs.org. In Orange County, use the county building permit portal. If the property has unpermitted additions, those need to be disclosed separately on the Transfer Disclosure Statement in addition to any condition issues.</p>
        <p>Get a professional inspection before you set a price or accept any offer. Understanding what is underneath the clutter before you negotiate gives you accurate information and reduces your legal exposure. Sellers who rush past this step consistently get the worst outcomes and face the highest post-close risk.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">We buy Southern California homes in any condition.</h4>
          <p className="text-gray-600 text-sm mb-4">Including properties with severe hoarding, estate situations, and active probate. We can also help you evaluate what a traditional listing would realistically net after cleanout and carrying costs so you can compare both paths with accurate numbers. No obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal advice. California real estate law is complex and fact-specific. Consult a licensed California real estate attorney before entering into any sale agreement. Open Market Offers operates under a licensed California real estate agent. </p>
      </div>
    ),
  },
    "stop-paying-hoa-california": {
    tag: "Seller Tips",
    date: "September 16, 2026",
    readTime: "6 min read",
    title: "What Happens When You Stop Paying Your HOA in California",
    intro:
      "Most California homeowners in HOA communities think of unpaid dues as a billing problem. They are not. Under the Davis-Stirling Act, an HOA has the legal authority to place a lien on your home and foreclose on it for unpaid assessments — even if your mortgage is completely current.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>Under California's Davis-Stirling Common Interest Development Act, which governs all homeowner associations in the state, an HOA has the legal authority to place a lien on your home and foreclose on it for unpaid assessments. That can happen even if your mortgage is completely current. This article covers exactly what happens, in what order, and what your options are.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The step-by-step process California HOAs follow</h2>
        <p><strong className="font-medium text-gray-900">Step one: Delinquency notice.</strong> Once you miss an assessment payment, the HOA will send a Notice of Delinquent Assessment as required by California Civil Code Section 5660. This notice must include an itemized statement of all charges, including the delinquent assessment, late charges not exceeding 10 percent of the delinquent amount or $10 whichever is greater, and interest not to exceed 12 percent annually under Civil Code Section 5650.</p>
        <p><strong className="font-medium text-gray-900">Step two: Pre-lien notice.</strong> Before the HOA can record a lien against your property, California law requires it to send you a pre-lien notice by certified mail at least 30 days in advance. This is your most important window. A lien has not been recorded yet. You can still negotiate a payment plan, dispute charges through the HOA's internal dispute resolution process, or pay in full without the transaction affecting your title.</p>
        <p><strong className="font-medium text-gray-900">Step three: Lien recording.</strong> If you do not respond or pay within that 30-day window, the HOA records an assessment lien against your property with the county recorder's office. That lien is now a public record and a cloud on your title. You cannot sell or refinance the property without resolving it. The lien includes the delinquent assessments plus costs, attorney fees, and interest.</p>
        <p><strong className="font-medium text-gray-900">Step four: Foreclosure threshold.</strong> California law under Civil Code Section 5720 prohibits an HOA from initiating foreclosure unless the delinquent assessments total at least $1,800 or the delinquency is at least 12 months old. Fines and late fees alone do not count toward that threshold. Once you cross that line, the HOA board must vote to approve foreclosure and serve you with formal notice.</p>
        <p><strong className="font-medium text-gray-900">Step five: Notice of Default.</strong> Once the board approves foreclosure and notice is served, a 90-day cure period begins. If you pay the full amount owed including all fees and costs within those 90 days, the foreclosure stops. If you do not, the HOA can record a Notice of Trustee Sale setting a foreclosure auction date at least 20 days out.</p>
        <p><strong className="font-medium text-gray-900">Step six: Foreclosure sale.</strong> If no payment is made, the property goes to auction. The redemption period after an HOA foreclosure in California under Civil Code Section 5715 is only 90 days. That is a tight window to reclaim your home after it has already been sold.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What a recorded HOA lien does to a pending sale</h2>
        <p>If you have an HOA lien on your property and you are trying to sell, the lien must be resolved before escrow can close. Title insurance will not be issued with an outstanding HOA lien, and no buyer's lender will fund a purchase with a clouded title. The lien gets paid from your sale proceeds at closing, which reduces what you walk away with.</p>
        <p>The HOA can also wait until you sell and demand full payment during escrow. If the outstanding balance has grown to include years of fees, interest, late charges, and attorney fees, the amount demanded at closing can be significantly higher than the original delinquent amount.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What your options are if you have fallen behind</h2>
        <p><strong className="font-medium text-gray-900">Contact the HOA before a lien is recorded.</strong> The pre-lien notice period is your best window. Many HOAs prefer collecting through a structured payment plan over proceeding to foreclosure. Approach them directly, request an itemized statement, verify every line item for accuracy, and negotiate in writing. Errors on HOA statements do occur and can be challenged through the internal dispute resolution process before any lien is recorded.</p>
        <p><strong className="font-medium text-gray-900">If a lien has already been recorded</strong>, you can still pay in full, negotiate a payoff amount, or dispute charges through a formal process. An HOA attorney can assess whether the HOA followed all required statutory procedures. Procedural errors in the pre-lien notice or lien recording process can sometimes invalidate the lien entirely.</p>
        <p><strong className="font-medium text-gray-900">If you are trying to sell</strong> and a lien is blocking the transaction, the lien will be paid through escrow. Work with your escrow officer to request a payoff demand from the HOA early in the transaction so there are no surprises at closing.</p>
        <p><strong className="font-medium text-gray-900">If the HOA has already initiated foreclosure proceedings</strong>, consult a California real estate attorney immediately. You are inside a timeline governed by specific statutory deadlines, and missing any one of them can cost you the property.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">One thing most sellers do not know</h2>
        <p>An HOA cannot foreclose based on fines and late fees alone. Under Civil Code Section 5725, fines are not assessments. If your delinquent balance is made up primarily of fines for CC&R violations rather than unpaid dues, the HOA cannot use the lien and foreclosure process to collect them. It can sue you in small claims court, or it can wait until you sell and demand payment in escrow. But it cannot foreclose on fines alone. Knowing this distinction matters if you are reviewing an itemized demand and trying to understand what is actually collectible through each mechanism.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">We can help you understand your options.</h4>
          <p className="text-gray-600 text-sm mb-4">If you own a Southern California home with a recorded HOA lien and are trying to understand what selling would realistically net, we can walk you through both a cash sale and a traditional listing with accurate numbers. No obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal advice. California HOA law is complex and fact-specific. Consult a licensed California real estate attorney if you have a recorded HOA lien or are facing HOA foreclosure proceedings. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "wildfire-disclosure-southern-california": {
    tag: "Seller Tips",
    date: "September 17, 2026",
    readTime: "7 min read",
    title: "Wildfire Disclosure Requirements When Selling a Home in Southern California",
    intro:
      "The January 2025 Palisades and Eaton fires permanently changed what Southern California sellers must disclose and, more importantly, what buyers can actually get financed. Two things shifted under you: the state redrew its fire maps in 2025, pulling far more homes into disclosure territory, and the insurance market tightened to the point that the biggest threat to your sale is often not a form at all.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>If you own a home in or near a fire hazard zone, the law now requires more of you at the point of sale, and the real risk to your closing may have nothing to do with paperwork. Here is what is required, what changed in 2025, and where deals actually fall apart.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The three disclosures every California seller has to handle</h2>
        <p>California requires a written disclosure package on virtually every sale of a one-to-four-unit home, including as-is sales. Three documents matter for fire.</p>
        <p><strong className="font-medium text-gray-900">Transfer Disclosure Statement.</strong> Governed by California Civil Code Section 1102, it requires you to disclose all known material defects and conditions of the property. Staying silent about something you know is the fastest path to a lawsuit after closing.</p>
        <p><strong className="font-medium text-gray-900">Natural Hazard Disclosure Statement.</strong> Governed by Civil Code Section 1103, it tells the buyer whether the property sits in a state-designated hazard zone, including a fire hazard severity zone. California is the only state in the country that mandates this report. Sellers typically order it from a licensed third-party vendor for roughly $50 to $150, and it takes about 10 to 15 days, which is why ordering it early is standard practice.</p>
        <p><strong className="font-medium text-gray-900">AB 38 fire-hardening disclosure.</strong> Governed by Civil Code Section 1102.6f, this is the one most sellers do not see coming. It applies to homes in a High or Very High Fire Hazard Severity Zone that were built before January 1, 2010.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What changed in 2025: the new CAL FIRE maps</h2>
        <p>For much of Southern California, the fire hazard maps had not been meaningfully updated since around 2011. That ended in 2025. The Office of the State Fire Marshal released updated Local Responsibility Area maps in four phases between February and March 2025, with the phase covering Southern California released on March 24, 2025. The new maps classify land into moderate, high, and very high zones, where the older local maps often only flagged very high.</p>
        <p>Once the state recommends a zone, a local agency cannot lower it. Under Government Code Section 51179, a city or county can only keep the state designation or raise it, and must adopt the maps by ordinance within 120 days of release, though adoption timing varies by city. The practical result is simple. Many Southern California homes that were never in a designated fire zone are now mapped into one, which means disclosure obligations that did not apply to your neighbor's sale two years ago may apply to yours today.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The AB 38 fire-hardening disclosure, expanded July 1, 2025</h2>
        <p>If your home is in a High or Very High Fire Hazard Severity Zone and was built before January 1, 2010, AB 38 requires more than checking a box. You must disclose fire-vulnerable features you are aware of, such as an untreated wood shake or shingle roof or gutters without covers that let flammable debris collect. Since July 1, 2021, you must also provide documentation that the property complies with defensible space rules under Public Resources Code Section 4291. If that documentation is not available before escrow closes, the buyer and seller can agree in writing that the buyer will obtain it within one year of closing. That escape hatch is common, but it shifts a real obligation onto the buyer, and informed buyers negotiate it into the price.</p>
        <p>As of July 1, 2025, the disclosure expanded again. The notice must now include the State Fire Marshal's list of low-cost home-hardening retrofits, and you must indicate which of those measures currently exist on the home, even if the answer is none. The California Association of Realtors updated its standard disclosure form to include this checklist.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The real deal-killer: insurance</h2>
        <p>Here is where fire-zone sales actually fall apart, and it has little to do with paperwork. A mortgage lender will not fund a loan without proof of a bound homeowners policy. In many high-fire Southern California ZIP codes, standard carriers have stopped writing, and the only option is the California FAIR Plan, the state's insurer of last resort, which covers fire only and is usually paired with a separate Difference in Conditions policy for everything else.</p>
        <p>The strain is well documented. As of June 2026, the FAIR Plan reported 696,562 policies in force, a roughly 157 percent increase since September 2022, with total exposure near $768 billion. In the highest-risk Los Angeles ZIP codes, an estimated 41 percent of homes were insured through the FAIR Plan as of early 2026. The FAIR Plan filed for an average rate increase of about 35.8 percent in October 2025, effective April 2026, with the most exposed policyholders facing more. Basic coverage in the most exposed areas can run roughly $5,000 to $25,000 a year.</p>
        <p>Two things make this a seller's problem. A financed buyer who cannot secure acceptable insurance cannot close, no matter how clean your disclosures are, and this is now the single most common reason wildfire-zone deals collapse in escrow. On top of that, FAIR Plan policy issuance can take two to three weeks, a real obstacle on a short closing timeline.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What this does to your sale price and timeline</h2>
        <p>Disclosure alone carries a measurable cost. Research from Resources for the Future found that homes facing wildfire disclosure sold for roughly 4.3 percent less on average, with a larger effect in Southern California and in the years following major fires. On top of that discount, you carry the risk that a financed buyer removes contingencies, then discovers late that no carrier will write the policy, and the deal unwinds after you have already taken the home off the market for weeks.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">One thing most sellers do not know</h2>
        <p>The insurance problem only kills financed sales. A cash buyer does not have a lender requiring a bound policy before closing, which means the single most common reason fire-zone deals collapse simply does not apply. That does not erase your disclosure obligations. You still owe the buyer an honest Natural Hazard Disclosure, an accurate Transfer Disclosure Statement, and the AB 38 fire-hardening notice if your home qualifies. But it removes the one variable you have the least control over: whether a third-party carrier decides your buyer's house is worth writing.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">We can help you understand your options.</h4>
          <p className="text-gray-600 text-sm mb-4">If you own a Southern California home in a fire hazard zone and want to know what a clean, contingency-free sale would realistically net compared to a traditional financed listing, we can walk you through both sets of numbers honestly. No obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal advice. California wildfire disclosure and insurance rules are complex, fact-specific, and change frequently. Confirm your property's current fire hazard zone designation with CAL FIRE and consult a licensed California real estate attorney or your NHD provider before completing your disclosures. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
      "prop-19-inherited-home-california": {
    tag: "Seller Tips",
    date: "September 17, 2026",
    readTime: "7 min read",
    title: "What Prop 19 Does to Your Property Taxes When You Inherit a Home in California",
    intro:
      "Most families assume that when they inherit their parents' house, they inherit the low property tax bill that came with it. Since February 16, 2021, that is no longer true in California. Proposition 19 rewrote the rules for inherited property, and for many heirs the result is a property tax bill several times higher than what their parents paid.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>Here is exactly how Prop 19 works, who gets hit, and why so many heirs end up selling.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What Prop 19 actually changed</h2>
        <p>Under the old law, Proposition 58, a parent could transfer a primary residence to a child with no property tax reassessment at all, no matter what the home was worth or what the child did with it. Parents could also pass down up to $1 million of assessed value in other property, such as rentals and vacation homes, with the low tax base intact. Families used this for decades to keep inherited homes affordable to hold.</p>
        <p>Proposition 19, which took effect February 16, 2021, largely eliminated that. The broad parent-child exclusion is gone. What remains is a narrow exclusion with strict conditions, and missing any one of them triggers a full reassessment to current market value.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The only way to keep the low tax base now</h2>
        <p>Three things all have to be true. The property has to be the parent's family home, meaning their principal residence. It has to pass to a child, or in some cases a grandchild. And the child has to move in as their own principal residence within one year of the transfer and file for the homeowners' exemption.</p>
        <p>If the home is anything other than your primary residence after you inherit it, a rental you keep, a vacation house, or a home you simply do not move into, it is reassessed to full current market value. There is no exclusion at all. For most heirs, who already have their own home and inherit their parents' as a second property, this is the default outcome.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Even moving in does not fully protect you</h2>
        <p>There is a value cap on top of the primary-residence rule. The exclusion protects the parent's existing assessed value plus roughly $1.04 million of additional value. For transfers occurring between February 16, 2025 and February 15, 2027, the exact figure set by the Board of Equalization is $1,044,586. That amount adjusts every two years, with the next change due February 16, 2027.</p>
        <p>If the home's current market value is higher than the parent's assessed value plus that cap, the excess gets added to your new assessed value. Here is the math on a common case. Say your parents' assessed value is $300,000 and the home is now worth $1.5 million. The protected amount is $300,000 plus $1,044,586, which is $1,344,586. The market value exceeds that by $155,414, and that difference is added on. Your new assessed value becomes about $455,414, versus the $300,000 your parents were taxed on. Your property tax bill increases by roughly half again, permanently.</p>
        <p>In higher-priced Southern California markets, where plenty of homes run well past $2 million, the cap barely moves the needle. Many heirs there face a near-full reassessment even when they do everything right.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Why this pushes so many heirs to sell</h2>
        <p>The reassessment takes effect from the date of transfer, which is usually the date of death. That means the higher tax starts accruing immediately, on top of insurance, maintenance, and any remaining mortgage, while you are still deciding what to do. For a home you cannot or do not want to live in, the carrying cost adds up fast.</p>
        <p>There is also a federal rule that works in your favor if you sell. When you inherit, your cost basis in the home resets to its market value at the date of death. This is called a stepped-up basis. It means selling soon after you inherit often triggers little or no capital gains tax, because there has been almost no gain since you acquired it. For many heirs, a prompt sale is the cleanest financial move: you avoid the reassessed tax bill piling up, and the step-up minimizes what you owe on the sale. This is a separate federal tax matter, so confirm the specifics with a tax professional.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">One thing most sellers do not know</h2>
        <p>A living trust does not save you from Prop 19. Families routinely assume that putting the house in a revocable living trust sidesteps the reassessment. It does not. A trust helps you avoid probate, but it does not exempt inherited real estate from Prop 19. The rules apply based on your relationship to the owner and how the property is used, not on how title is held.</p>
        <p>And do not count on a repeal bailing you out. Efforts to roll back Prop 19's inheritance rules have repeatedly failed to reach the ballot, most recently falling short of qualifying for the November 2026 election. For now and the foreseeable future, this is the law.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">Inherited a home and the numbers do not work?</h4>
          <p className="text-gray-600 text-sm mb-4">If you have inherited a Southern California home and the new property tax bill does not pencil out, we can walk you through what a fast, as-is cash sale would realistically net compared to holding or listing it. Because your basis stepped up at the date of death, selling soon often means little to no capital gains. Honest numbers, no obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal or tax advice. Proposition 19 and California property tax rules are complex and fact-specific, and the exclusion amount changes over time. Confirm your property's current assessed value and any reassessment with your county assessor, and consult a licensed California real estate attorney or tax professional before making decisions. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "new-commission-rules-california": {
    tag: "Seller Tips",
    date: "September 17, 2026",
    readTime: "6 min read",
    title: "The New Commission Rules: What California Home Sellers Need to Know in 2026",
    intro:
      "For decades, selling a home in California meant handing over 5 to 6 percent of the sale price in commission, split between your listing agent and the buyer's agent, treated as a fixed cost. That is no longer how it works. Between the 2024 national settlement and a California law that went further, the rules for who pays the buyer's agent have been rewritten.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>Here is what actually changed, what it means for your bottom line, and where the savings are real versus overstated.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What actually changed</h2>
        <p>Two things drove this. First, the National Association of Realtors settled a set of antitrust lawsuits for $418 million, and the practice changes took effect August 17, 2024. That settlement did two big things: buyer-agent compensation can no longer be advertised on the MLS, and buyers must now sign a written agreement with their agent before touring homes, one that spells out what the agent is owed and who is expected to pay it.</p>
        <p>Second, California went further than the settlement required. Governor Newsom signed AB 2992 on September 24, 2024, effective January 1, 2025, which wrote buyer-broker representation requirements directly into state law under Civil Code Title 4.1. In California, a written buyer-broker agreement stating the compensation is now a legal requirement, not just an industry rule. The California Association of Realtors rolled out a new form for it, the Buyer Representation and Broker Compensation Agreement.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What it means for you as a seller</h2>
        <p>The bundled 5 to 6 percent is no longer automatic. As a seller, you are no longer expected to advertise a commission to the buyer's agent, and you are not required to pay one at all. Commission was never actually set by law, it was always negotiable, but that fact is now explicit and sits at the center of the deal instead of being buried in your listing agreement.</p>
        <p>You can still choose to offer a buyer-agent concession if you want to. The difference is that it is now negotiated in the offer or the purchase contract, not posted on the MLS for every buyer's agent to see.</p>
        
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Where the savings are real, and where they are overstated</h2>
        <p>Here is the honest part the headlines skip. Yes, you now have more explicit control, and in some sales that means keeping money you used to hand over automatically. But in practice, on a competitive open-market listing, most sellers still offer a buyer-agent concession, commonly around 2.5 to 3 percent, to attract buyers and avoid shrinking their pool. The California Association of Realtors' own tracking through early 2026 shows that the total compensation reaching agents has not dropped dramatically in the first year after the change.</p>
        <p>On top of that, your listing agent's own fee still applies, now commonly quoted around 2 to 3 percent on its own. So if you list on the open market, you are very likely still paying something to both sides. The rules gave you leverage. They did not make selling free.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">One thing most sellers do not know</h2>
        <p>There is one way to take the commission question off the table entirely: a direct sale. When you sell straight to a cash buyer, there is no listing agent and no buyer's agent involved, which means no listing commission and no buyer-agent concession on either side. The entire negotiation over who pays the buyer's agent simply disappears.</p>
        <p>The tradeoff is honest. A direct cash sale usually comes in below what a fully marketed, top-dollar listing would fetch. But you keep the whole commission stack, skip the concessions, and close faster with far fewer costs along the way. Which path wins depends on your priorities: squeezing out the highest possible price, or speed, certainty, and paying zero agent fees.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">Not sure which path nets you more?</h4>
          <p className="text-gray-600 text-sm mb-4">If you are weighing a traditional listing against a direct sale, we can show you both numbers side by side: what you would likely net after commissions and concessions on the open market versus a straight cash sale with no agent fees at all. Honest numbers, no obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal or financial advice. Commission rates are negotiable and vary by transaction, and real estate rules change. Confirm current requirements with a licensed California real estate professional before making decisions. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "cash-buyer-retrade-escrow": {
    tag: "Seller Tips",
    date: "September 18, 2026",
    readTime: "7 min read",
    title: "The Retrade: How Some Cash Buyers Lower Their Price After You Are in Escrow, and How to Stop It",
    intro:
      "You accept a strong cash offer, sign the contract, and finally exhale. Then a week or two later the buyer comes back with a lower number and a story about problems they 'found.' This tactic has a name in the industry: retrading. It is common, it is deliberate, and it works because by the time it happens, you have already told every other buyer no.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>Here is exactly how it works and how to protect yourself before you ever sign.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">How the retrade works</h2>
        <p>A retrade is when a buyer renegotiates the price down after getting your home under contract, usually during the due diligence or inspection window. The playbook is simple. The buyer makes a strong, sometimes even high, offer to win the contract and tie up your property. Then, during their inspection period, they manufacture a reason to cut the price, pointing to repairs, market conditions, or issues they claim to have discovered. You are now stuck choosing between two bad options: accept less than you agreed to, or blow up the deal and start over.</p>
        <p>This is not a fringe scam. It is a recognized practice. In slower markets especially, some buyers will deliberately offer more than they actually intend to pay, purely to control the property, then renegotiate down once you are committed and your other options are gone. Real estate professionals openly call a pattern of repeated price cuts after signing the mark of an unprofessional operator. And on investor forums, you can find buyers coaching each other to treat the inspection as a tool to find any excuse to lower the price, working from the assumption that no house is perfect.</p>
        <p>To be fair, not every price change is a retrade. If an inspection turns up a genuine, major, undisclosed problem, a renegotiation can be legitimate. The retrade is the version where the discovery is manufactured, vague, or was obvious before they ever made the offer.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Why it works on sellers</h2>
        <p>The tactic preys on your position. By the time the buyer retrades, you have declined other offers, taken your home off the market, and often made plans that depend on this sale closing: a new home, a move, a deadline. Relisting means weeks of lost time and starting from zero. Buyers who do this know that many sellers, especially motivated ones dealing with a move, financial pressure, or an inherited property, will swallow a lower price rather than absorb the delay. Your urgency is the leverage.</p>
        
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The warning signs, before you sign</h2>
        <p>You can spot most retrade risk in the offer itself. Watch for these.</p>
        <p><strong className="font-medium text-gray-900">An offer well above the others.</strong> If a cash offer comes in noticeably higher than the others you received, sometimes that is real, and sometimes it is bait to win the contract so they can chip it down later.</p>
        <p><strong className="font-medium text-gray-900">Tiny or no earnest money.</strong> A serious cash buyer puts down a real deposit, commonly 1 to 3 percent of the price. Predatory operators offer as little as a few hundred dollars, because walking away later costs them almost nothing.</p>
        <p><strong className="font-medium text-gray-900">A long due diligence window.</strong> A 30-day inspection period, or language that makes the sale subject to an inspection or contractor walkthrough after you have already signed, gives them room to work. Honest buyers do their homework before they make the offer, not after.</p>
        <p><strong className="font-medium text-gray-900">Vague escape clauses.</strong> Terms like subject to partner approval or subject to investment committee approval are trap doors that let the buyer exit or renegotiate for almost any reason.</p>
        <p><strong className="font-medium text-gray-900">The phrase and/or assigns.</strong> Next to the buyer name, this often means they are a wholesaler who intends to flip your contract to a third party, not the actual buyer. If they cannot find an end buyer at their price, they will come back to retrade you or simply disappear.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">How to protect yourself</h2>
        <p>You have more control than you think. Build these into the deal.</p>
        <p><strong className="font-medium text-gray-900">Require real earnest money</strong> held by a neutral title or escrow company, never handed directly to the buyer. One to three percent is normal.</p>
        <p><strong className="font-medium text-gray-900">Make the earnest money non-refundable after a short inspection deadline,</strong> so it goes hard. This is the single most effective deterrent. A buyer with several thousand dollars they will lose by walking away is far less likely to retrade than one with a few hundred at stake. It puts their skin in the game, not just yours.</p>
        <p><strong className="font-medium text-gray-900">Keep the inspection window short,</strong> in the range of 7 to 14 days, not 30. The longer the window, the more room they have to shop your contract or invent a reason to cut the price.</p>
        <p><strong className="font-medium text-gray-900">Minimize contingencies</strong> and get the price and terms in writing, and be wary of any open-ended subject to language.</p>
        <p><strong className="font-medium text-gray-900">Ask two direct questions:</strong> can you show proof of funds, and are you the actual buyer or are you assigning this contract to someone else? An honest buyer answers both without hesitation.</p>
        <p>And if a buyer does retrade you with no legitimate new reason, be willing to say no. Experienced sellers refuse to reward the tactic, and a buyer who bid honestly in the first place will not need to.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">One thing most sellers do not know</h2>
        <p>A cash offer is only as good as the buyer ability and intention to actually close on it. The number written on the offer means nothing if the plan all along was to chip it down later. This is why the earnest money terms matter more than the headline price. A slightly lower offer backed by a large, non-refundable deposit from the real buyer is worth more than a higher offer with a token deposit from someone who may be shopping your contract around. Read the deposit and the deadlines before you fall in love with the price.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">Have an offer you are not sure about?</h4>
          <p className="text-gray-600 text-sm mb-4">When we make a cash offer, the number we put in writing is the number we close on. We do our diligence before we make the offer, we put real earnest money into escrow, and we are the actual buyer, not a middleman flipping your contract. If you have an offer in hand and want a straight second opinion on whether its terms protect you, we are glad to look it over. No obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal advice. Contract terms, earnest money rules, and your options if a buyer breaches vary by situation and by state. Have your purchase agreement reviewed by a licensed California real estate attorney before signing. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "sell-house-needs-major-repairs-socal": {
    tag: "Seller Tips",
    date: "September 18, 2026",
    readTime: "6 min read",
    title: "Selling a House That Needs Major Repairs in Southern California: What You Need to Know in 2026",
    intro:
      "A cracked foundation, a roof at the end of its life, fire or water damage, or old electrical and plumbing you cannot afford to update. Whatever it is, you already know the repair is bigger than your budget, and now you are wondering whether you can even sell the house in that condition. The short answer is yes, but there are things you have to get right, starting with what California requires you to tell the buyer.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>Understanding those disclosure rules is what protects you from a lawsuit later. Here is what you need to know.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Selling as-is does not mean you can stay silent</h2>
        <p>This is the single biggest misunderstanding sellers have. In California, as-is only means you are not agreeing to pay for repairs or give credits. It does not release you from your duty to disclose. Under California Civil Code sections 1102 through 1102.14, sellers of one-to-four unit homes must complete a written Transfer Disclosure Statement describing every known material defect, and buyers cannot waive that right, even in an as-is sale.</p>
        <p>A material defect is anything a reasonable buyer would want to know before deciding to buy or what to pay. For a home that needs work, that squarely includes foundation movement, roof leaks, water intrusion, mold, drainage problems, and defects in major systems like electrical, plumbing, and HVAC. If you know about it, it goes on the form.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Disclose it even if you already fixed it</h2>
        <p>Sellers get tripped up here constantly. You have to disclose known problems even if the damage was repaired and is no longer visible. Past water intrusion, a leak you patched, a foundation that was shored up, all of it belongs on your disclosures, with dates and any contractor records you have. The legal test is not whether the problem is fixed. It is whether a buyer would consider the history important to their decision.</p>
        <p>There is a reason to take this seriously beyond doing the right thing. Court filings show that a large share of post-sale disclosure lawsuits trace back to exactly three things: unpermitted work, prior water or mold history, and known defects in major systems that the seller left off the form. A defect you disclose creates almost no liability. The same defect discovered after closing, undisclosed, is how sellers end up in court paying far more than the repair ever would have cost. When in doubt, write it down.</p>
        
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What needing repairs does to a normal sale</h2>
        <p>Beyond disclosure, major repairs change how the sale itself goes. A traditional buyer using a mortgage runs into two walls. Their lender may refuse to fund a loan on a home with serious structural, roof, or safety issues until the work is done, which you would be expected to pay for before closing. And even when financing is possible, buyers who see the disclosures and the inspection report will ask for a lower price or repair credits, or simply walk. This is why homes needing significant work often sit, fall out of escrow, or sell for less than the sticker price after all the back and forth.</p>
        <p>A quick word on insurance, since fire and water damage often involve a claim. Whether it makes more sense to use claim proceeds to repair the home or to sell it in its current condition depends on your situation, the size of the claim, and your timeline. It is worth thinking through before you commit either way, and worth asking a professional about.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Your three real options</h2>
        <p>Broadly, you have three paths. You can make the repairs and sell on the open market, which can bring the highest price but requires money you may not have, plus time and effort. You can list the home as-is and let the market price in the work, which avoids the repair bill but usually means a lower offer, a longer wait, and buyers who may still try to renegotiate. Or you can sell directly to a cash buyer who purchases the home in its current condition, which is faster and removes the financing and repair hurdles entirely, in exchange for a price that reflects the work the buyer is taking on.</p>
        <p>None of these is automatically the right answer. The best choice depends on how much the repairs would cost, how much time you have, and whether your priority is the highest possible number or simply being done.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">One thing most sellers do not know</h2>
        <p>You do not have to fix anything, or even clean up, to sell a house that needs major work. A cash buyer who purchases as-is takes the property in its current condition, which means the repair you cannot afford stops being your problem. That does not remove your duty to disclose what you know, honest disclosures protect you no matter who you sell to, but it does remove the pressure to come up with repair money you do not have just to get the house sold.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">Have a house that needs more work than you can take on?</h4>
          <p className="text-gray-600 text-sm mb-4">If you own a Southern California home that needs major repairs, we can talk through what an as-is cash sale would look like compared to fixing it up or listing it. We give you honest numbers and let you decide. No obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal advice. California disclosure law is detailed and fact-specific, and your obligations depend on your exact situation. Consult a licensed California real estate attorney about your disclosures before selling. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "sell-house-tax-lien-behind-property-taxes-california": {
    tag: "Seller Tips",
    date: "September 18, 2026",
    readTime: "7 min read",
    title: "Behind on Property Taxes or Selling With a Tax Lien in California: What You Need to Know in 2026",
    intro:
      "Falling behind on property taxes, or finding out there is a lien on your home, is one of those things that feels far worse than it usually is. Most people assume a lien freezes them in place, that they cannot sell until it is gone. In the large majority of cases, that is simply not true. Here is what California law actually says, and where the real risk is if you wait too long.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>Here is how unpaid property taxes work, how liens get handled when you sell, and when a slow sale becomes a real problem.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What happens when you fall behind on California property taxes</h2>
        <p>California property taxes come in two installments. The first is delinquent after December 10, the second after April 10. Miss a deadline and the county adds a 10 percent penalty to that installment automatically. If any part of your annual bill is still unpaid when the fiscal year ends on June 30, the property becomes tax-defaulted on July 1.</p>
        <p>Here is the part that matters, and the part sellers most often get wrong in both directions. Tax default does not mean you are about to lose your home. Under the California Revenue and Taxation Code, once residential property goes into default, you have a five-year redemption period before the county tax collector gains the power to sell it at public auction. During those five years, penalties and interest accumulate, but the home is yours, and you can pay the balance, set up an installment plan, or sell at any point. Only after five years of unpaid taxes, when the county records a Notice of Power to Sell, does the property head toward auction.</p>
        <p>So the clock is real, but it is long. What you do not want to do is ignore it until year five, because your options narrow sharply the closer you get to that auction.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Can you sell a house that has a lien on it? Almost always, yes</h2>
        <p>This is the question that stops most sellers cold, and the answer is more reassuring than they expect. A lien does not legally prevent you from listing your home, accepting an offer, or going into escrow. What it does is attach to the title, which means it has to be resolved before ownership can transfer to the buyer. That resolution normally happens at closing, out of your sale proceeds, and you do not pay anything out of pocket up front.</p>
        <p>Here is the actual sequence. When you go under contract, the title company runs a title search that surfaces every recorded lien: property tax, Franchise Tax Board, IRS, HOA, judgment, or contractor. Each lienholder is sent a payoff demand for the exact balance owed. At closing, escrow pays those liens directly from your proceeds, in priority order, before you receive anything. The lienholders file releases, the buyer gets clear title, and you walk away with whatever remains after the payoffs and costs. Title and escrow companies handle this every single day. You do not have to contact the IRS or the county yourself, and you do not need to clear the lien before you sell.</p>
        
        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">When it takes more work: not enough equity</h2>
        <p>The one scenario that requires real effort is when your sale price will not cover all the liens in full. Even then, you are not stuck. The IRS and California's Franchise Tax Board both have documented programs for exactly this situation. A lien discharge can remove the lien from the property so the sale can close, even though the underlying debt stays with you. A subordination can move a lien behind another so a deal can proceed. And many private lienholders, judgment creditors and contractors especially, will accept a reduced payoff to settle quickly rather than wait years to collect. These take coordination and time, which is the main reason low-equity, lien-heavy sales move slowly on the open market.</p>
        <p>One timing note worth knowing: government liens are not fast. A California FTB lien payoff is requested through the state's eDemand system and generally needs to be started well ahead of closing, and federal IRS releases can take weeks. On a tight timeline, getting those payoff requests started the day escrow opens is what keeps a close on track.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">One thing most sellers do not know</h2>
        <p>You do not have to pay off a single lien, or a single dollar of back taxes, before you sell. It all gets handled through escrow out of the proceeds, and the buyer takes clean title on the other side. The reason this matters for a cash sale is timing. A traditional listing can take months, and if you are deep into that five-year window, or the liens are complicated enough to spook a financed buyer or their lender, months you may not have. A cash buyer who can close quickly can satisfy the tax debt before the auction clock runs out and take on the coordination of clearing the liens, which is often the difference between resolving this on your terms and losing the equity you have left.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">Behind on taxes or dealing with a lien?</h4>
          <p className="text-gray-600 text-sm mb-4">If you are behind on your property taxes, or you have a lien on your Southern California home and are not sure where you stand, we can walk you through what selling would actually net you after the payoffs, honestly, with real numbers. Often it is far less of an obstacle than it feels like. No obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal or tax advice. California tax and lien rules are detailed and fact-specific, and timelines and relief programs depend on your exact situation. Consult a licensed California real estate attorney or tax professional, or your county tax collector, before making decisions. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "sell-fire-damaged-home-socal": {
    tag: "Seller Tips",
    date: "September 22, 2026",
    readTime: "7 min read",
    title: "How to Sell a Fire-Damaged Home in Southern California",
    intro:
      "The 2025 LA fires damaged or destroyed more than 16,000 structures. Many of those property owners are now facing a decision most people are completely unprepared for. Here is what California law requires, what your options are, and how to think through the financial decision.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>The 2025 Los Angeles fires destroyed or damaged more than 16,000 structures across LA County. Many of those property owners are now facing a decision that most people are completely unprepared for: what do you do with a home that has been partially or fully damaged by fire, and how do you sell it?</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What California law requires you to disclose</h2>
        <p>California Civil Code Section 1102 requires disclosure of all known material facts that affect the value or desirability of a property. Fire damage is a material fact. Prior fire history is a material fact. Smoke remediation work, structural engineering reports, and open insurance claims all qualify for disclosure on the Transfer Disclosure Statement and the Seller Property Questionnaire.</p>
        <p><strong className="font-medium text-gray-900">Fire damage must be disclosed even if fully repaired.</strong> California law does not allow you to stay silent about prior fire damage just because the work is done. The repair history, the cause, the extent of the original damage, and who performed the remediation all belong in your disclosure package. Withholding material facts post-close can trigger liability under California Civil Code Section 1102.13.</p>
        <p><strong className="font-medium text-gray-900">A Natural Hazard Disclosure report is required separately</strong> if the property is located in a designated Fire Hazard Severity Zone. After the 2025 fires, the state redrew its fire hazard maps and significantly expanded the zones that require this disclosure. Properties in communities that were not previously in a designated zone may now be. Confirm your property's current hazard zone status at the CAL FIRE website before listing.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What fire damage does to your buyer pool</h2>
        <p>Conventional lenders will not finance a home that is not habitable and structurally sound. FHA, Fannie Mae, and Freddie Mac guidelines all require an appraiser to certify the home as safe, sound, and structurally sufficient before a loan can fund. A fire-damaged home fails that test until documented repairs are complete and a new appraisal is issued.</p>
        <p>That means your buyer pool, from the day the fire occurs until full documented repairs are completed, consists almost entirely of cash buyers, real estate investors, and builders. No retail financing competition means less price pressure pushing offers upward. Fire-damaged California properties are selling at 40 to 70 percent of pre-fire value in 2026, reflecting the absence of conventionally financed buyers in the market.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The insurance question and why it controls your timeline</h2>
        <p>An open fire insurance claim controls your sale timeline in ways most sellers do not anticipate. If you have an active claim, your mortgage lender is typically a named party on the insurance payout. That means the lender must sign off on how the proceeds are used, and they have a legal interest in ensuring the money goes toward repairing the collateral for their loan.</p>
        <p>You have two basic options with the insurance proceeds. You can settle the claim, receive the payout, and then sell the property as-is at a price that reflects the damaged condition. Or you can sign over the insurance proceeds to the buyer as part of the transaction. Cash buyers experienced with fire-damaged inventory are familiar with both structures.</p>
        <p>Do not sell the property before talking to a California attorney who represents policyholders if your claim has not yet settled. Insurance companies in California are not required to honor policy proceeds once you have transferred ownership without proper assignment language in the contract. Getting this wrong can cost you the entire insurance payout.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The rebuild math most sellers do not run</h2>
        <p>California rebuild costs in 2026 run between $350 and $900 per square foot depending on location, materials, permitting jurisdiction, and contractor availability. Most Southern California homeowners with fire damage are underinsured by 20 to 40 percent relative to actual current rebuild costs.</p>
        <p>A 1,800 square foot home destroyed by fire in Los Angeles County would cost between $630,000 and $1.6 million to rebuild from the ground up in 2026. Rebuild permitting in California after a major fire event adds 12 to 24 months before construction can begin in many jurisdictions. That is 12 to 24 months of mortgage payments, insurance, property taxes, and temporary housing costs before the rebuilt home is ready to sell. When you stack actual costs against a cash sale of the damaged property today, the cash path frequently produces a better net present value outcome than rebuilding and selling later.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Your four options as a seller</h2>
        <p><strong className="font-medium text-gray-900">Sell as-is to a cash buyer.</strong> You sell the property in its current damaged condition. The buyer accepts all repair responsibility. This is the fastest path, typically closing in 7 to 21 days, with no out-of-pocket repair costs on your end. Offers reflect the buyer's estimated repair costs, holding costs, and margin, which is why as-is prices run 30 to 60 percent below pre-fire value in most SoCal markets.</p>
        <p><strong className="font-medium text-gray-900">Wait for insurance settlement and sell as-is.</strong> You let the claim run its course, receive your payout, and then sell the damaged property to a cash buyer. You keep the insurance proceeds and sell at the as-is price. This produces two separate pools of money but requires waiting on the claim, which can take months to over a year for complex losses.</p>
        <p><strong className="font-medium text-gray-900">Repair and sell on the open market.</strong> You use insurance proceeds and out-of-pocket funds to complete repairs, obtain a final inspection, and list the home for conventionally financed buyers. This path takes the longest and carries the most execution risk, but it reopens your buyer pool to the full market. Even after full repair, buyers will know about the fire history through mandatory disclosure, and some will discount their offers accordingly.</p>
        <p><strong className="font-medium text-gray-900">Sell the lot.</strong> If the structure is a total loss, the land itself still has value. In desirable Southern California neighborhoods, lot value can represent 60 to 80 percent of the pre-fire home value. Some sellers find that a lot sale combined with insurance proceeds produces a better outcome than attempting to rebuild or sell a severely damaged structure.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What to do first</h2>
        <p>Before you contact any buyer or agent, take these steps. Get a structural engineering assessment to document the extent of the damage. This protects you legally, gives buyers accurate information, and establishes the baseline for your insurance claim. Pull your insurance policy and read the assignment of benefits provisions carefully. Understand what your lender's rights are regarding the proceeds. Consult a California policyholder attorney if you have any uncertainty about how the sale will affect your claim. Review your property's current fire hazard zone designation on the CAL FIRE website before you prepare any disclosures.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">We buy Southern California homes with fire damage regularly.</h4>
          <p className="text-gray-600 text-sm mb-4">Including partial losses, total losses, and properties with open insurance claims. We can help you evaluate what selling as-is after your claim settles would produce versus selling today. We give you both numbers and let you decide. No obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call {SITE.phone}</a>
            <a href="/" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a free home value</a>
          </div>
        </div>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal, tax, or insurance advice. California real estate and insurance law are complex and fact-specific. Consult a licensed California real estate attorney and a California-licensed public adjuster before making any decisions about selling a fire-damaged property. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
     "sell-inherited-house-without-probate-riverside-san-bernardino": {
    tag: "Inherited Homes",
    date: "September 28, 2026",
    readTime: "7 min read",
    title: "Inherited a House in Riverside or San Bernardino County? The $750,000 Rule That Can Skip Full Probate",
    intro:
      "Inherited a home in Riverside or San Bernardino County? If it is worth $750,000 or less, you may not need full probate. Here is how it works and your options.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>Most families assume an inherited house has to go through a full California probate case before anyone can sell it. For years, that was true for almost every home. For many families today, it is not.</p>
        <p>A 2025 change to the Probate Code created a shorter court process for a parent&apos;s home worth $750,000 or less. In Riverside and San Bernardino counties, where the typical home sells for well under that number, this can save a family months of waiting and thousands in costs.</p>
        <p>No pressure, no pitch. Here is how the rule works, who it fits, what can go wrong, and your real options once you have the court order.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What changed in California probate law</h2>
        <p>Assembly Bill 2016 changed Probate Code section 13151. If a parent dies leaving a home that was their primary residence in California, and the home&apos;s gross value is $750,000 or less, the heirs can file a short court petition instead of opening a full probate case. They must wait at least 40 days after the death to file.</p>
        <p>The old limit for this petition was $184,500, so most Southern California homes never qualified. The new limit applies when the owner died on or after April 1, 2025, and the state&apos;s official value chart says it will next be adjusted on April 1, 2028.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Why this matters more in the Inland Empire</h2>
        <p>The $750,000 line lands very differently depending on where the house is. In August 2026, the median price of an existing single-family home was $632,990 in Riverside County and $522,370 in San Bernardino County, according to the California Association of Realtors. In Orange County, it was $1,452,500.</p>
        <p>In other words, the typical Inland Empire home falls under the limit, and the typical Orange County home is nearly double it. A median is only a midpoint, though. Higher-priced neighborhoods in both counties can land above the line, and the only number the court uses is the official appraisal described below.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Does your inherited home qualify?</h2>
        <p>Every one of these has to be true:</p>
        <ul className="list-disc pl-6 space-y-2 my-4">
          <li><strong>It was your parent&apos;s primary residence in California.</strong> Rentals and vacation homes do not qualify. The law also says the home does not have to be where your parent lived at the time of death, which matters if they had moved into assisted living or a relative&apos;s home.</li>
          <li><strong>The gross value is $750,000 or less.</strong> The mortgage is not subtracted. A $780,000 home with a $300,000 loan does not qualify.</li>
          <li><strong>Your parent died on or after April 1, 2025,</strong> and at least 40 days have passed.</li>
          <li><strong>No full probate case is open,</strong> unless the court-appointed personal representative agrees in writing.</li>
          <li><strong>Every heir is on board.</strong> Riverside Superior Court&apos;s own guide says all legal heirs must sign the petition.</li>
        </ul>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">How the petition works in Riverside County</h2>
        <p>Riverside Superior Court publishes its own step-by-step guide. In short:</p>
        <p><strong>Get the official appraisal first.</strong> The value must come from a court-appointed probate referee, not a real estate agent or an online estimate.</p>
        <p><strong>File the petition and attachments.</strong> Riverside requires a certified death certificate, a copy of the grant deed, a copy of the will if there is one, and the referee&apos;s appraisal. If there is a will, the court says the original must be filed within 30 days of the death.</p>
        <p><strong>Mail notice to the family and wait for the hearing.</strong> Court examiners review each file about a month before the scheduled hearing and flag anything that needs to be fixed.</p>
        <p><strong>Record the order.</strong> After the hearing, you take a certified copy of the court order to the Riverside County Recorder&apos;s Office. That recorded order is what allows the heirs to sell.</p>
        <p>Riverside assigns probate filings to its Western, Mid-County, or Desert region based on where your parent lived. San Bernardino County uses the same statewide forms, but check with its probate division or self-help center for local requirements before you file.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">How long does it take?</h2>
        <p>Full probate in California commonly takes 9 to 12 months or longer. The primary residence petition usually takes a few months, mostly driven by the 40-day wait, the appraisal, and the court&apos;s hearing calendar.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">You don&apos;t have to figure this out alone.</h4>
          <p className="text-gray-600 text-sm mb-4">While the court process moves forward, we can show you a cash number and an estimated listing number side by side, so the whole family can decide with real numbers and zero obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg">Call (714)916-2720</a>
            <a href="/sell/inherited-house" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg">Get a free home value</a>
          </div>
        </div>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Three things that catch families off guard</h2>
        <p><strong>One heir can hold everything up.</strong> Every person who inherits a share must either join the petition or formally give up their share. If one sibling refuses, the family may be back to full probate or a court-ordered sale.</p>
        <p><strong>You can become responsible for your parent&apos;s debts.</strong> Heirs who use this petition can become personally responsible for the decedent&apos;s unsecured debts, like credit cards and medical bills, up to the value of their share of the home&apos;s equity. Ask an estate attorney about this before you file.</p>
        <p><strong>The house keeps costing money.</strong> The mortgage, insurance, utilities, and property taxes do not pause while you wait for a hearing. If no heir moves in, the home will likely be reassessed for property taxes under Prop 19. Heirs who do move in may qualify for an exclusion of up to $1,044,586 for transfers through February 15, 2027. <a href="/blog/prop-19-inherited-home-california" className="text-[#0D5A58] underline">Read our full Prop 19 guide.</a></p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Can you sell the house before the court order?</h2>
        <p>Not until the order is recorded and every heir who received a share signs the sale documents. What you can do now is get organized: order the referee appraisal, gather the death certificate and deed, and get real numbers on what the home is worth as-is versus after repairs.</p>
        <p>Be careful with any buyer who pushes your family to sign a purchase contract before you have legal authority to sell. <a href="/blog/cash-buyer-retrade-escrow" className="text-[#0D5A58] underline">Here is how retrading works and how to stop it.</a></p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Your three real options once the order is recorded</h2>
        <p><strong>Sell for cash, as-is.</strong> No repairs, no cleanout, no showings, and a closing date you choose. This works well when heirs live in different cities, the home needs work, or the family wants a clean, simple split.</p>
        <p><strong>List on the open market.</strong> Listing can bring a higher price, but it usually means repairs, cleaning out a lifetime of belongings, showings, and more time. Always compare what you actually walk away with, not just the sale price. <a href="/blog/fair-price-home" className="text-[#0D5A58] underline">How to know if you are getting a fair price.</a></p>
        <p><strong>One heir keeps the house.</strong> One sibling can buy out the others, often with a new loan, or move in and look into the Prop 19 exclusion. Talk to a CPA before choosing this path.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Frequently asked questions</h2>
        <p><strong>Can I sell my deceased parent&apos;s house without probate in California?</strong><br />Often, yes. If the home was their primary residence, is appraised at $750,000 or less, and they died on or after April 1, 2025, the heirs may be able to use a Petition to Determine Succession to Primary Residence (form DE-310) instead of full probate. Homes held in a living trust usually avoid probate entirely.</p>
        <p><strong>What is the California probate limit in 2026?</strong><br />For a primary residence, the limit is $750,000 in gross value. For personal property collected by affidavit, the limit is $208,850 for deaths on or after April 1, 2025.</p>
        <p><strong>Does the mortgage count against the $750,000 limit?</strong><br />No. The court looks at the full appraised value of the home, not the equity.</p>
        <p><strong>Do all siblings have to agree?</strong><br />Every heir must either join the petition or formally give up their share. If one refuses, you will likely need full probate or another court process.</p>
        <p><strong>Is the petition cheaper than full probate?</strong><br />Generally yes, because it skips most of the steps of a full estate administration. There is still a court filing fee, a referee appraisal fee, and attorney fees if you hire one. A fee waiver is available for families who qualify.</p>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal, tax, or financial advice. Please consult a licensed California estate attorney and CPA regarding your specific situation. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
    "house-not-selling-orange-county-expired-listing": {
    tag: "Seller Tips",
    date: "September 28, 2026",
    readTime: "7 min read",
    title: "Orange County House Didn't Sell? What to Do After Your Listing Expires",
    intro:
      "Orange County listing expired or sitting too long? Here is why homes are sitting longer this fall, what to check before you relist, and your real options.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>If your Orange County home just came off the market without selling, you are not alone, and it does not mean the house is unsellable. It usually means something about the price, the condition, or the presentation did not match what buyers were willing to do this season.</p>
        <p>No pressure, no pitch. Here is what the Orange County market is actually doing right now, what your old listing agreement may still control, and your real options from here.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Why Orange County homes are sitting longer this fall</h2>
        <p>The homes that sell in Orange County are still selling fast. In August 2026, the median Orange County single-family home sold in 27 days at a median price of $1,452,500, according to the California Association of Realtors.</p>
        <p>The homes that do not sell are sitting longer. By the end of August, the median active Orange County listing had been on the market 45 days, the highest level of the year. The median Orange County listing price also dropped from $1,395,000 in May to $1,299,000 in August, according to Realtor.com data.</p>
        <p>Mortgage rates are part of the story. Freddie Mac&apos;s average 30-year fixed rate was 6.37% in early April and 6.95% by September 17. Higher rates shrink what buyers can afford, and buyers respond by passing on homes that feel overpriced.</p>
        <p>Put simply, well-priced homes still go quickly. Homes priced above the market sit, and the longer they sit, the more buyers assume something is wrong.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Why a home usually does not sell</h2>
        <p>It almost always comes down to one of four things.</p>
        <p><strong className="font-medium text-gray-900">Price.</strong> The home was priced against other active listings or a hoped-for number instead of recent closed sales in the neighborhood.</p>
        <p><strong className="font-medium text-gray-900">Condition.</strong> Deferred repairs, dated finishes, or inspection issues that buyers do not want to take on at today&apos;s rates.</p>
        <p><strong className="font-medium text-gray-900">Presentation.</strong> Weak photos, no floor plan, or listing details that did not show the home at its best.</p>
        <p><strong className="font-medium text-gray-900">Access.</strong> Limited showing windows, tenants in place, or a home that was hard to see on short notice.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">First, check how your listing ended</h2>
        <p>Before you do anything else, confirm your listing status. An expired listing means the agreement ran out. A withdrawn listing may only mean the home was taken off the MLS while the listing agreement is still in effect. A canceled listing means you and the brokerage agreed in writing to end it.</p>
        <p>If your listing agreement is still active, talk to your current agent first. Signing with someone else or selling on your own while it is active can leave you owing a commission.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">The clause in your old listing agreement that can still cost you</h2>
        <p>Most California listing agreements, including the standard Residential Listing Agreement from the California Association of Realtors, include a safety clause, sometimes called a protection or continuation period. It can require you to pay your former agent&apos;s commission if you sell to certain buyers within a set number of days after the listing ends.</p>
        <p>It does not cover everyone who saw the listing online. It covers buyers who physically entered and were shown the property, or who submitted a signed written offer, and your agent must give you a written list of those buyers before the listing period expires.</p>
        <p>Ask your former agent for that list, check the number of days in your agreement, and keep both handy before you talk to any buyer.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">Not sure what to do next?</h4>
          <p className="text-gray-600 text-sm mb-4">We can show you a cash offer and an estimated relisting net side by side, so you can compare real numbers before you sign anything new.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call (714)916-2720</a>
            <a href="/#quote" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get a cash offer</a>
          </div>
        </div>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Your three real options</h2>
        <p><strong className="font-medium text-gray-900">Relist with a new strategy.</strong> Price to recent closed sales, fix the issues that came up in showings or inspections, and refresh the photos. If you want to relist through our partner, listing services are provided by Nathan Bernal, Condor Real Estate, DRE# 01408342.</p>
        <p><strong className="font-medium text-gray-900">Sell as-is for cash.</strong> No repairs, no more showings, and a closing date you choose. Compare what you actually walk away with, not just the headline price. <a href="/blog/fair-price-home" className="text-[#0D5A58] underline">How to know if you are getting a fair price.</a></p>
        <p><strong className="font-medium text-gray-900">Take it off the market and wait.</strong> If you do not need to sell, waiting is an option, but the mortgage, property taxes, insurance, and upkeep keep running every month. Know your monthly carrying cost before you decide.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What to change if you relist</h2>
        <p><strong className="font-medium text-gray-900">Price to what sold, not what is listed.</strong> Anchor your price to homes like yours that closed in the last three to six months. Active listings only tell you what other sellers hope to get.</p>
        <p><strong className="font-medium text-gray-900">Fix what buyers flagged.</strong> If showings or inspections kept turning up the same issue, fix it or price for it. Buyers at today&apos;s rates have little room left for surprise repairs.</p>
        <p><strong className="font-medium text-gray-900">Know what you will pay.</strong> Who pays the buyer&apos;s agent is now negotiable. <a href="/blog/new-commission-rules-california" className="text-[#0D5A58] underline">Read what changed in the commission rules.</a></p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Frequently asked questions</h2>
        <p><strong className="font-medium text-gray-900">What happens when a listing expires in California?</strong><br />The listing agreement ends and the home comes off the market. You are free to relist with any brokerage or sell another way, but a safety clause in your old agreement may still cover certain buyers for a set number of days.</p>
        <p><strong className="font-medium text-gray-900">What is the difference between an expired and a withdrawn listing?</strong><br />An expired listing has ended. A withdrawn listing is off the market, but the listing agreement may still be in effect. Confirm which one applies before you sign anything new.</p>
        <p><strong className="font-medium text-gray-900">Do I owe my old agent a commission if I sell after my listing expires?</strong><br />Possibly. It depends on whether your agreement has a safety clause, whether the buyer is on the written list your agent gave you before the listing ended, and whether you sign with that buyer within the protection period. Read your agreement or ask a real estate attorney.</p>
        <p><strong className="font-medium text-gray-900">How long does it take to sell a house in Orange County right now?</strong><br />Homes that sold in August 2026 had a median of 27 days on market. Active listings that had not sold were sitting a median of 45 days by the end of August.</p>
        <p><strong className="font-medium text-gray-900">Can I sell my Orange County house as-is?</strong><br />Yes. You can sell to a cash buyer with no repairs, or list it as-is and price for its condition. California disclosure rules still apply either way. <a href="/blog/sell-house-needs-major-repairs-socal" className="text-[#0D5A58] underline">Read our guide to selling a house that needs major repairs.</a></p>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal, tax, or financial advice. Please consult a licensed California real estate attorney regarding your specific situation. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
  ),
  },
    "how-to-sell-house-fast-southern-california": {
    intro: "The median home sale in California takes 60 days from listing to close. When time is not on your side, that timeline is a problem. Here is what actually controls how fast your home sells in 2026 and what your real options are.",
    title: "How to Sell Your House Fast in Southern California",
    date: "November 30, 2026",
    readTime: "7 min read",
    tag: "Seller Tips", 
    content: (
     <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
      <p>If you need to sell your house fast in Southern California, the timeline you are working against is not short. The median home sale in California takes about 60 days from listing to close — 33 days to find a buyer, then another 27 days in escrow. In Los Angeles, the median days on market alone hit 69 days in early 2026. That is two to three months before you see a single dollar.</p>
    <p>When time is not on your side, that timeline is a problem. Here is what actually controls how fast your home sells, and what your real options are.</p>
    <h2>Why Homes Sit on the Market Longer in 2026</h2>
    <p>The Southern California market shifted in 2026. There are an estimated 43 percent more sellers than buyers nationally, inventory is up, and buyers have more leverage than they have had since before the pandemic. Rising repair costs and longer negotiation cycles are pushing more sellers toward alternatives to the traditional listing process.</p>
    <p>That does not mean your home cannot sell quickly on the MLS. It means you need to know what you are doing, and you need realistic expectations about what fast actually looks like right now.</p>
    <h2>The Full Timeline If You List on the MLS</h2>
    <p>Here is what a traditional sale looks like in Southern California in 2026:</p>
    <ul>
      <li>Pre-listing preparation (repairs, staging, photography): 2 to 6 weeks</li>
      <li>Active days on market before an offer: 25 to 69 days depending on county and price point</li>
      <li>Escrow and closing: 30 to 45 days after an accepted offer</li>
    </ul>
    <p>Total: 3 to 5 months from the day you decide to sell to the day you close. That assumes no deal falls out of escrow, no lender delays, and no drawn-out renegotiations after inspection.</p>
    <p>Orange County runs faster than LA County. San Diego runs competitive. Riverside and San Bernardino have slowed more than the coastal markets. Price point matters too — homes under $800,000 in desirable areas still move. Homes over $1.5 million are sitting longer in most of the region.</p>
    <h2>What Makes a Home Sell Fast on the Open Market</h2>
    <p>Price is the single biggest factor. Homes that sit are almost always overpriced relative to what buyers can find nearby. In a market with more inventory, buyers have options. If your home is not competitive on price within the first two weeks, it will not sell fast.</p>
    <p>Condition is second. Buyers with conventional financing cannot purchase a home with significant deferred maintenance if it does not appraise or if the lender flags it. If your home needs a new roof, has foundation issues, has unpermitted additions, or has visible water damage, your buyer pool shrinks immediately.</p>
    <p>Presentation matters for speed. Homes with professional photography sell faster. Homes that are clean, decluttered, and staged — even lightly — get more showings. More showings mean faster offers.</p>
    <h2>Selling As-Is to a Cash Buyer</h2>
    <p>If you do not have time for repairs, staging, and 60-plus days on the market, selling directly to a cash buyer is the other path. Here is what that timeline looks like:</p>
    <ul>
      <li>Cash offer: typically within 24 to 48 hours of your first conversation</li>
      <li>No repairs, no showings, no open houses</li>
      <li>Closing: as fast as 7 to 14 days, or on a date you choose</li>
    </ul>
    <p>The tradeoff is price. A cash buyer is taking on the carrying costs, repair risk, and resale uncertainty that a retail buyer does not. You will not get full market value. What you get is certainty and speed.</p>
    <p>What cash buyers offer that the MLS does not is certainty. No financing contingencies. No appraisal. No buyer backing out three weeks into escrow because their lender changed the terms. If you need to close, you close.</p>
    <h2>Who Cash Buyers Are Right For</h2>
    <p>Selling to a cash buyer makes the most sense when one or more of these applies:</p>
    <ul>
      <li>You need to close by a specific date</li>
      <li>Your home needs major repairs you cannot fund</li>
      <li>You are behind on mortgage payments or facing foreclosure</li>
      <li>You inherited the property and want a fast close</li>
      <li>You are an out-of-state owner</li>
      <li>Your home has unpermitted work, fire damage, or foundation issues</li>
    </ul>
    <p>If none of those apply, listing on the MLS will almost always net you more money.</p>
    <p>Call or text us at (714) 916-2720 or submit your address below and we will follow up within 24 hours.</p>
    <hr />
    <p><em>This article is for informational purposes only and does not constitute legal, tax, or financial advice. Real estate transactions involve complex legal and financial considerations. Consult a qualified professional before making any decisions. Open Market Offers operates under a licensed California real estate agent.</em></p>
        </div>
    ),
  },
    "help-with-mortgage-payments-california": {
    tag: "Foreclosure",
    date: "December 1, 2026",
    readTime: "8 min read",
    title: "Help With Mortgage Payments in California: What to Do If You Can't Pay in 2026",
    intro:
      "Behind on your mortgage in California, or about to be? Here are the free help options, the deadlines that protect you, the scams to avoid, and when selling makes sense.",
    content: (
      <div className="space-y-6 text-gray-600 leading-relaxed font-light text-[15px]">
        <p>If you are searching for help with your mortgage, you are far from alone. Searches for help with mortgage payments have climbed to record levels, including here in California, and mortgage delinquencies have been rising for more than a year.</p>
        <p>The good news is that you have more options and more legal protection than most homeowners realize, and the best help is free. No pressure, no pitch. Here is what to do first, the help available to you, how much time California law gives you, and when selling is the right call.</p>

        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-gray-900 mb-2">The short answer</h4>
          <p className="text-gray-600 text-sm">Call your mortgage servicer as soon as you know you cannot make a payment, and contact a free HUD-approved housing counselor at (800) 569-4287. Apply for help early. If you submit a complete application within 120 days of your first missed payment, your servicer cannot begin foreclosure until your application has been addressed.</p>
        </div>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Why so many Californians are searching for mortgage help right now</h2>
        <p>Mortgage stress is rising. In its first-quarter 2026 survey, the Mortgage Bankers Association reported delinquencies up from a year earlier, driven mostly by FHA and VA loans. FHA foreclosure inventory reached its highest level since late 2018.</p>
        <p>Higher borrowing costs make it harder to refinance your way out. The average 30-year mortgage rate was 7.28% as of November 19, 2026, according to Freddie Mac.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">What to do first if you can&apos;t pay your mortgage</h2>
        <ol className="list-decimal pl-6 space-y-2 my-4">
          <li><strong className="font-medium text-gray-900">Call your mortgage servicer now.</strong> The number is on your monthly statement. Tell them why you cannot pay and ask what options are available. Do not wait until you have missed several payments.</li>
          <li><strong className="font-medium text-gray-900">Talk to a free HUD-approved housing counselor.</strong> Call (800) 569-4287 or use the Find a Housing Counselor tool at consumerfinance.gov. Counselors help you understand your options and work with your servicer at no cost.</li>
          <li><strong className="font-medium text-gray-900">Submit a complete application for help.</strong> Send every document your servicer asks for, keep copies, and write down the date you sent them. The earlier you apply, the more protection you have.</li>
          <li><strong className="font-medium text-gray-900">Never stop paying on a stranger&apos;s advice.</strong> The Consumer Financial Protection Bureau warns that being told to stop paying your mortgage is a sign of a scam.</li>
        </ol>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Mortgage help options available in 2026</h2>
        <p>Your servicer decides which options you qualify for based on your loan type and your hardship. These are the most common.</p>
        <p><strong className="font-medium text-gray-900">Forbearance.</strong> A temporary pause or reduction in payments for homeowners facing a short-term hardship. The missed amount still has to be repaid later.</p>
        <p><strong className="font-medium text-gray-900">Repayment plan.</strong> You pay your regular payment plus part of the past-due amount each month until you are caught up. Freddie Mac repayment plans can run up to 12 months.</p>
        <p><strong className="font-medium text-gray-900">Payment deferral.</strong> Your missed payments move to the end of the loan, and your regular monthly payment stays the same.</p>
        <p><strong className="font-medium text-gray-900">Loan modification.</strong> A permanent change to your loan terms, such as a longer term or lower rate. For Fannie Mae and Freddie Mac loans, the Flex Modification targets a 20% reduction in principal and interest for eligible borrowers.</p>
        <p><strong className="font-medium text-gray-900">FHA loans.</strong> FHA&apos;s partial claim can cover missed payments with a zero-interest second loan secured by your home. FHA generally requires you to complete a three-month trial payment plan before a permanent option is finalized.</p>
        <p><strong className="font-medium text-gray-900">VA loans.</strong> The VA launched a new Partial Claim Program on June 15, 2026. It brings a delinquent VA loan current without changing your interest rate, and the amount is repaid without interest when you sell, refinance, or pay off the loan. Veterans who cannot reach a resolution with their servicer can call the VA at 877-827-3702, option 6.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Is there a California mortgage relief program in 2026?</h2>
        <p>The two main state programs are closed to new applicants. The California Mortgage Relief Program, which used federal funds to cover missed payments, ran from 2021 to 2025. The CalAssist Mortgage Fund, which helped homeowners whose homes were destroyed or severely damaged in disasters like the 2025 Los Angeles fires, stopped accepting new applications on November 3, 2026.</p>
        <p>Check the California Housing Finance Agency (CalHFA) website for new programs, and ask a housing counselor what is available in your county.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">How long before foreclosure in California?</h2>
        <p>California foreclosures follow a set timeline, and you have rights at every step.</p>
        <ul className="list-disc pl-6 space-y-2 my-4">
          <li>Federal rules generally prevent your servicer from starting foreclosure until you are more than 120 days behind.</li>
          <li>Your servicer must contact you, or make the required attempts, at least 30 days before recording a Notice of Default.</li>
          <li>After the Notice of Default is recorded, you have three months to bring the loan current.</li>
          <li>The sale date cannot be earlier than three months and 20 days after the Notice of Default is recorded.</li>
          <li>You can still reinstate the loan by paying the past-due amount and fees up to five business days before the sale.</li>
        </ul>
        <p>All told, the earliest a California foreclosure sale can happen is roughly 230 days after you fall behind, and many take longer. If you already have a Notice of Default, <a href="/blog/how-to-stop-foreclosure-socal" className="text-[#0D5A58] underline">read our foreclosure guide</a>.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Your rights as a California homeowner</h2>
        <p><strong className="font-medium text-gray-900">A single point of contact.</strong> Under the California Homeowner Bill of Rights, when you ask for a loan modification or other foreclosure prevention option, your servicer must assign a specific person or team who knows your file.</p>
        <p><strong className="font-medium text-gray-900">Limits on dual tracking.</strong> California law restricts servicers from moving forward with a foreclosure while your complete loan modification application is under review.</p>
        <p><strong className="font-medium text-gray-900">More time if you list your home.</strong> Since January 1, 2025, a California law known as AB 2424 postpones a scheduled foreclosure sale by 45 days, one time, if the trustee receives a signed listing agreement with a licensed California real estate broker at least five business days before the sale. The listing must be publicly marketed, and the agreement must be sent by certified or tracked mail. A signed purchase agreement can earn one more 45-day postponement.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">How to spot a mortgage relief scam</h2>
        <p>Homeowners who are behind on their mortgage are a top target for scams. Watch for these warning signs.</p>
        <ul className="list-disc pl-6 space-y-2 my-4">
          <li><strong className="font-medium text-gray-900">Upfront fees.</strong> No one in California, including attorneys and real estate agents, can charge you in advance for loan modification help.</li>
          <li><strong className="font-medium text-gray-900">Unregistered consultants.</strong> Foreclosure consultants who offer to stop a foreclosure must register with the California Attorney General and post a $100,000 bond.</li>
          <li><strong className="font-medium text-gray-900">Redirected payments.</strong> Being told to stop paying your mortgage, or to send payments to someone other than your servicer.</li>
          <li><strong className="font-medium text-gray-900">Fake credentials.</strong> Offers of a forensic audit, or logos that look like a government seal but are slightly different.</li>
          <li><strong className="font-medium text-gray-900">Signing over your deed.</strong> Never transfer title to a so-called foreclosure rescuer who promises you can rent the home and buy it back later.</li>
        </ul>
        <p>Report suspected loan modification scams to the California Department of Real Estate at 877-373-4542.</p>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">When selling your home is the right move</h2>
        <p>If a modification will not make your payment affordable, or you do not want to stay, selling before a foreclosure sale can protect the equity you have built. Your options:</p>
        <p><strong className="font-medium text-gray-900">List it.</strong> Listing usually brings the highest price if you have time, and under AB 2424 a listing can also earn a one-time 45-day postponement of a scheduled sale. Listing services through our partner are provided by Nathan Bernal, Condor Real Estate, DRE# 01408342.</p>
        <p><strong className="font-medium text-gray-900">Sell as-is for cash.</strong> Faster and simpler when time is short or the home needs work. Compare what you actually walk away with, not just the price. <a href="/blog/fair-price-home" className="text-[#0D5A58] underline">How to know if you are getting a fair price.</a></p>
        <p><strong className="font-medium text-gray-900">Short sale.</strong> If you owe more than the home is worth, your lender may agree to accept less than the full balance. This requires lender approval and can take time.</p>
        <p><strong className="font-medium text-gray-900">Know your right to cancel.</strong> If a Notice of Default has been recorded and you sell your home to an investor, California&apos;s Home Equity Sales Contracts Act lets you cancel the contract until midnight of the fifth business day after you sign, or until 8 a.m. on the day of the trustee&apos;s sale, whichever comes first.</p>

        <div className="bg-[#EBF4F4] border-l-4 border-[#0D5A58] rounded-xl p-6 my-8">
          <h4 className="font-display text-xl text-[#0D5A58] mb-2">Talk it through before you decide.</h4>
          <p className="text-gray-600 text-sm mb-4">Your servicer and a HUD-approved counselor are free and should be your first calls. If selling is on the table, we can show you a cash number and an estimated listing net side by side, with no obligation.</p>
          <div className="flex gap-3 flex-wrap">
            <a href={`tel:${SITE.phoneE164}`} className="bg-[#0D5A58] text-white text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#0a4846] transition-colors">Call (714)916-2720</a>
            <a href="/#quote" className="border border-[#0D5A58] text-[#0D5A58] text-sm font-medium px-5 py-2.5 rounded-lg hover:bg-[#EBF4F4] transition-colors">Get your home value</a>
          </div>
        </div>

        <h2 className="font-display text-2xl font-normal text-gray-900 mt-10 mb-2">Frequently asked questions</h2>
        <p><strong className="font-medium text-gray-900">Who do I call if I need help with my mortgage payments?</strong><br />Start with your mortgage servicer, using the number on your monthly statement. Then call a free HUD-approved housing counselor at (800) 569-4287. You should never have to pay anyone to help you avoid foreclosure.</p>
        <p><strong className="font-medium text-gray-900">How many mortgage payments can you miss before foreclosure in California?</strong><br />Your servicer generally cannot start foreclosure until you are more than 120 days behind. California&apos;s Notice of Default and Notice of Sale periods then add at least three months and 20 days, so the earliest possible sale is roughly 230 days after you fall behind.</p>
        <p><strong className="font-medium text-gray-900">Can I get help with my mortgage before I miss a payment?</strong><br />Yes. Call your servicer as soon as you know you cannot make a payment. Forbearance is available to homeowners facing a short-term hardship, not only to those already behind.</p>
        <p><strong className="font-medium text-gray-900">Is it legal to charge an upfront fee for a loan modification in California?</strong><br />No. California law prohibits anyone, including attorneys, foreclosure consultants, and real estate agents, from collecting payment before all promised loan modification services are performed.</p>
        <p><strong className="font-medium text-gray-900">Is there a California mortgage relief program right now?</strong><br />The California Mortgage Relief Program ended in 2025, and the CalAssist Mortgage Fund closed to new applications on November 3, 2026. Check CalHFA for new programs and ask a housing counselor about local help.</p>
        <p><strong className="font-medium text-gray-900">Can I sell my house if I am behind on my mortgage?</strong><br />Yes. You can sell any time before the foreclosure sale, and the loan is paid off from the sale proceeds at closing. Listing with a licensed broker can also earn a one-time 45-day postponement of a scheduled sale under AB 2424.</p>

        <p className="text-xs text-gray-400 mt-10 italic">This article is for informational purposes only and does not constitute legal, tax, or financial advice. Please consult a licensed California real estate attorney or a HUD-approved housing counselor regarding your specific situation. Open Market Offers operates under a licensed California real estate agent.</p>
      </div>
    ),
  },
};

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const article = articles[params.slug];
  if (!article) return { title: "Not Found" };
  return {
    title: `${article.title} | Open Market Offers`,
    description: article.intro,
  };
}

export function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }));
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles[params.slug];
  if (!article) notFound();

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-5xl mx-auto px-6 py-14 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-14 items-start">
        <article>
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-[#0D5A58] transition-colors mb-8">
            ← Back to all articles
          </Link>
          <span className="bg-[#EBF4F4] text-[#0D5A58] text-[10px] font-semibold px-3 py-0.5 rounded-full inline-block mb-4">
            {article.tag}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-normal leading-tight text-gray-900 mb-4">
            {article.title}
          </h1>
          <div className="flex items-center gap-3 text-xs text-gray-400 mb-6">
            <span>Open Market Offers</span>
            <span>·</span>
            <span>{article.date}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
          <p className="text-base text-gray-500 leading-relaxed font-light border-l-4 border-[#B8955A] pl-5 mb-10">
            {article.intro}
          </p>
          {article.content}
        </article>

        <aside className="space-y-8 sticky top-20">
          <div className="bg-[#0D5A58] rounded-2xl p-6 text-white">
            <h4 className="font-display text-xl font-normal mb-2 leading-snug">
              Get your free home value
            </h4>
            <p className="text-white/65 text-xs leading-relaxed mb-4">
              Cash offer or listing — we show you both options with real numbers and zero pressure.
            </p>
            <a href={`tel:${SITE.phoneE164}`} className="block text-center bg-white text-[#0D5A58] font-semibold text-sm py-2.5 rounded-xl mb-2 hover:bg-gray-100 transition-colors">
              Call {SITE.phone}
            </a>
            <a href="/" className="block text-center text-white/60 text-xs hover:text-white transition-colors">
              openmarketoffers.com
            </a>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-800 mb-3 pb-2 border-b border-gray-100">
              More articles
            </p>
            {Object.entries(articles)
              .filter(([slug]) => slug !== params.slug)
              .map(([slug, a]) => (
                <div key={slug} className="py-3 border-b border-gray-100 last:border-none">
                  <span className="bg-[#EBF4F4] text-[#0D5A58] text-[10px] font-semibold px-2 py-0.5 rounded-full inline-block mb-1">
                    {a.tag}
                  </span>
                  <h4 className="font-display text-sm font-normal leading-snug">
                    <Link href={`/blog/${slug}`} className="text-gray-800 hover:text-[#0D5A58] transition-colors">
                      {a.title}
                    </Link>
                  </h4>
                </div>
              ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
