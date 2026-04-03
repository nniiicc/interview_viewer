export interface Theme {
  id: string;
  label: string;
  description: string;
}

export interface Interviewee {
  id: string;
  name: string;
  role: string;
  organization: string;
  tenure: string;
  color: string;
  colorBg: string;
  colorBgDark: string;
  colorBorder: string;
  colorBorderDark: string;
}

export interface Response {
  intervieweeId: string;
  themeId: string;
  text: string;
  tags: string[];
}

export const themes: Theme[] = [
  { id: "entry", label: "Entering Gig Work", description: "How and why participants started working in the gig economy" },
  { id: "autonomy", label: "Autonomy & Flexibility", description: "Experiences with scheduling, independence, and self-direction" },
  { id: "income", label: "Income & Financial Security", description: "Earnings stability, pay transparency, and financial planning" },
  { id: "algorithms", label: "Algorithmic Management", description: "Encounters with platform algorithms, ratings, and automated decisions" },
  { id: "benefits", label: "Benefits & Protections", description: "Access to healthcare, insurance, retirement, and safety nets" },
  { id: "regulation", label: "Views on Regulation", description: "Opinions on current and proposed gig economy regulations" },
  { id: "classification", label: "Worker Classification", description: "Perspectives on independent contractor vs. employee status" },
  { id: "organizing", label: "Collective Action", description: "Experiences with or attitudes toward worker organizing and solidarity" },
  { id: "platforms", label: "Platform Accountability", description: "How platforms communicate, enforce rules, and handle disputes" },
  { id: "future", label: "Future of Gig Work", description: "Where participants see the gig economy heading" },
];

export const interviewees: Interviewee[] = [
  {
    id: "p1", name: "GW-01", role: "Rideshare Driver", organization: "Uber / Lyft", tenure: "3 years",
    color: "text-blue-600 dark:text-blue-400",
    colorBg: "bg-blue-100", colorBgDark: "dark:bg-blue-900/40",
    colorBorder: "border-blue-200", colorBorderDark: "dark:border-blue-800",
  },
  {
    id: "p2", name: "GW-02", role: "Delivery Courier", organization: "DoorDash / Instacart", tenure: "4 years",
    color: "text-violet-600 dark:text-violet-400",
    colorBg: "bg-violet-100", colorBgDark: "dark:bg-violet-900/40",
    colorBorder: "border-violet-200", colorBorderDark: "dark:border-violet-800",
  },
  {
    id: "p3", name: "GW-03", role: "Freelance Designer", organization: "Fiverr / Upwork", tenure: "6 years",
    color: "text-emerald-600 dark:text-emerald-400",
    colorBg: "bg-emerald-100", colorBgDark: "dark:bg-emerald-900/40",
    colorBorder: "border-emerald-200", colorBorderDark: "dark:border-emerald-800",
  },
  {
    id: "p4", name: "GW-04", role: "TaskRabbit Handyman", organization: "TaskRabbit", tenure: "2 years",
    color: "text-amber-600 dark:text-amber-400",
    colorBg: "bg-amber-100", colorBgDark: "dark:bg-amber-900/40",
    colorBorder: "border-amber-200", colorBorderDark: "dark:border-amber-800",
  },
  {
    id: "p5", name: "GW-05", role: "Care Worker", organization: "Care.com / Private", tenure: "3 years",
    color: "text-rose-600 dark:text-rose-400",
    colorBg: "bg-rose-100", colorBgDark: "dark:bg-rose-900/40",
    colorBorder: "border-rose-200", colorBorderDark: "dark:border-rose-800",
  },
  {
    id: "p6", name: "GW-06", role: "Warehouse Flex Worker", organization: "Amazon Flex", tenure: "5 years",
    color: "text-cyan-600 dark:text-cyan-400",
    colorBg: "bg-cyan-100", colorBgDark: "dark:bg-cyan-900/40",
    colorBorder: "border-cyan-200", colorBorderDark: "dark:border-cyan-800",
  },
  {
    id: "p7", name: "GW-07", role: "Multi-Platform Driver", organization: "Uber / DoorDash / Grubhub", tenure: "3 years",
    color: "text-orange-600 dark:text-orange-400",
    colorBg: "bg-orange-100", colorBgDark: "dark:bg-orange-900/40",
    colorBorder: "border-orange-200", colorBorderDark: "dark:border-orange-800",
  },
];

export const responses: Response[] = [
  // Entry
  { intervieweeId: "p1", themeId: "entry", tags: ["layoff", "necessity"], text: "I got laid off from my office job in 2021 and needed money fast. A friend was already driving for Uber so I signed up. I thought it would be temporary—just a few months. That was three years ago. It's hard to go back to a nine-to-five once you've had this kind of schedule control, even with all the downsides." },
  { intervieweeId: "p2", themeId: "entry", tags: ["supplemental income", "student"], text: "I started doing deliveries during college to cover rent. The appeal was obvious—I could work between classes, no one was scheduling me for shifts. After graduation I kept doing it because the job market was rough. Now it's my primary income, which was never the plan." },
  { intervieweeId: "p3", themeId: "entry", tags: ["career choice", "creative work"], text: "For me it was intentional. I wanted to do design work on my own terms. The platforms gave me access to clients I never would have found otherwise. But I'll say this—the promise of being your own boss sounds a lot better than the reality of having fifty bosses who all want revisions." },
  { intervieweeId: "p4", themeId: "entry", tags: ["retirement", "side work"], text: "I retired from construction and was going stir-crazy. TaskRabbit let me keep using my skills without committing to a full-time gig. I do furniture assembly, minor repairs, that kind of thing. The money's decent but it's really about staying active and useful." },
  { intervieweeId: "p5", themeId: "entry", tags: ["childcare", "flexibility"], text: "I needed work that fit around my kids' school schedule. Traditional care jobs wanted full-time hours I couldn't do. The apps let me pick shifts—mornings, evenings, weekends when my sister could watch them. It's not ideal but it's the only thing that works for my family right now." },
  { intervieweeId: "p6", themeId: "entry", tags: ["immigration", "barriers"], text: "When I first came to the US, my credentials weren't recognized. I have an engineering degree from Mexico but nobody cared. Amazon Flex didn't ask about my degree—just could I lift boxes and follow GPS. It was humbling but it was income. I'm still here five years later." },
  { intervieweeId: "p7", themeId: "entry", tags: ["full-time pivot", "hustle culture"], text: "I drove for Uber part-time for about a year, then went all in. I run three apps simultaneously now. It's like playing a video game—you're always optimizing, chasing the surge, switching between platforms. Some weeks I clear $2,000. Some weeks I wonder what I'm doing with my life." },

  // Autonomy
  { intervieweeId: "p1", themeId: "autonomy", tags: ["schedule control", "trade-offs"], text: "The flexibility is real but it's also a trap. Yes, I can take Tuesday off. But if I take Tuesday off, I might not make rent. The freedom to choose your hours doesn't mean much when the economics force you to work all of them. I drive 50-60 hours a week most weeks." },
  { intervieweeId: "p2", themeId: "autonomy", tags: ["illusion", "hidden control"], text: "They call it flexibility but the algorithm decides everything. If I turn down too many orders, my acceptance rate drops and I get worse offers. If I'm not online during peak hours, I basically make nothing. The autonomy is cosmetic—the platform still controls the economics of every decision I make." },
  { intervieweeId: "p3", themeId: "autonomy", tags: ["genuine freedom", "client management"], text: "I genuinely value the autonomy. I can work from anywhere, choose my projects, set my rates—within reason. The platforms take a cut but I set my own boundaries. I've learned to fire bad clients, which is a luxury I never had in an agency job." },
  { intervieweeId: "p4", themeId: "autonomy", tags: ["age-appropriate", "self-pacing"], text: "At my age, being able to say 'I'm done for the day' when my back hurts is everything. No foreman telling me to push through. I take the jobs I want, leave the ones I don't. For someone in my situation, the flexibility is genuine and meaningful." },
  { intervieweeId: "p5", themeId: "autonomy", tags: ["constrained choice", "caregiving"], text: "I pick my hours but I don't really pick my hours, you know? I work when I can, which is whenever someone else can watch my kids. The app doesn't care about my constraints—it just shows what's available. True flexibility would mean being able to plan a week in advance, not scrambling for shifts." },
  { intervieweeId: "p6", themeId: "autonomy", tags: ["block system", "limited control"], text: "Amazon Flex uses blocks—you grab a shift window and that's your time. But the good blocks go in seconds. I'm sitting there refreshing the app at 3 AM trying to get a morning route. That's not autonomy, that's a lottery system where you have to be awake to buy a ticket." },
  { intervieweeId: "p7", themeId: "autonomy", tags: ["multi-app strategy", "optimization"], text: "Running multiple apps gives me more real autonomy than any single platform offers. If Uber's surge pricing is dead, I switch to DoorDash. If DoorDash is slow, Grubhub might have something. The freedom isn't from any one platform—it's from not being dependent on any one platform." },

  // Income
  { intervieweeId: "p1", themeId: "income", tags: ["expense opacity", "net vs gross"], text: "People hear I made $1,200 last week and think that's great. But after gas, insurance, car maintenance, self-employment tax, and the miles I put on my car? I'm probably netting $15 an hour. The platforms advertise gross earnings and let you figure out the rest. Most drivers don't do the math until it's too late." },
  { intervieweeId: "p2", themeId: "income", tags: ["pay cuts", "no notice"], text: "DoorDash cut base pay twice in the last year with zero notice. One day you're making $6.50 per delivery, the next it's $4. They don't announce it, they don't explain it. You just notice your weekly total is lower. There's no negotiation, no grievance process. They just change the terms and you deal with it." },
  { intervieweeId: "p3", themeId: "income", tags: ["race to bottom", "global competition"], text: "The biggest income challenge is global competition. Someone in another country will do the same design work for a fifth of what I charge. Platforms love this—it drives prices down. I've had to specialize heavily to justify my rates, but even then, clients constantly push for cheaper." },
  { intervieweeId: "p4", themeId: "income", tags: ["decent supplemental", "not primary"], text: "For supplemental income, it's fine. I clear $800-$1,000 a month working maybe 20 hours a week. That covers my extras—eating out, hobbies, gifts for grandkids. But I have a pension and Medicare. If this were my only income, I'd be in serious trouble." },
  { intervieweeId: "p5", themeId: "income", tags: ["poverty wages", "no sick pay"], text: "I worked through a stomach flu because I couldn't afford to take a day off. No sick pay, no PTO, nothing. If I don't work, I don't eat. And the care work I do—watching someone's elderly parent—pays $14 an hour through the app. The family is paying $28. Where does the other $14 go?" },
  { intervieweeId: "p6", themeId: "income", tags: ["tip dependence", "unpredictable"], text: "Some days I make $25 an hour with tips, some days $11. There's no way to predict it. The base pay from Amazon is laughable—you need tips to survive. But you don't know if a route will have good tippers until you've already driven 60 miles. It's gambling disguised as a job." },
  { intervieweeId: "p7", themeId: "income", tags: ["strategic earning", "burnout"], text: "I've gotten good at maximizing earnings—I know which areas surge, which times to switch apps, when to stop. On a good week I net $1,500 after expenses. But the mental load of constantly optimizing is exhausting. I'm not just driving, I'm running a one-person logistics company with no benefits." },

  // Algorithms
  { intervieweeId: "p1", themeId: "algorithms", tags: ["deactivation fear", "opaque"], text: "I got a warning once that my rating dropped below 4.7. No specifics about which rides, no way to contest it. Just 'improve or face deactivation.' My entire livelihood depends on an algorithm I can't see, can't understand, and can't appeal to. That's terrifying." },
  { intervieweeId: "p2", themeId: "algorithms", tags: ["behavioral nudging", "gamification"], text: "The app constantly nudges you. 'You're $12 away from a bonus!' So you take one more delivery. Then another. They've gamified the work so you never feel done. It's like a slot machine—the next order might be the big one. I've caught myself driving at 1 AM chasing a streak bonus." },
  { intervieweeId: "p3", themeId: "algorithms", tags: ["search ranking", "visibility"], text: "On Upwork, the algorithm decides who sees my profile. If I don't respond to messages within an hour, my ranking drops. If I decline a project, it counts against me. I'm not managing clients—I'm managing the algorithm. The actual design work is almost secondary to platform performance metrics." },
  { intervieweeId: "p4", themeId: "algorithms", tags: ["simple system", "mostly fair"], text: "Honestly, TaskRabbit's system isn't that bad. Customers pick me based on reviews and proximity. I set my rate. The algorithm mostly just matches supply and demand. Compared to what I hear from rideshare drivers, I've got it easy. But I know that could change any time the platform decides to." },
  { intervieweeId: "p5", themeId: "algorithms", tags: ["invisible scoring", "bias"], text: "I suspect the algorithm discriminates but I can't prove it. Workers in certain zip codes seem to get fewer offers. My friend and I signed up at the same time—she's white, I'm Black—and her app showed higher-paying jobs from day one. Maybe it's coincidence. But when the system is opaque, you can't rule anything out." },
  { intervieweeId: "p6", themeId: "algorithms", tags: ["route optimization", "impossible timelines"], text: "The routing algorithm gives you 40 stops in a 4-hour block. That's one stop every six minutes including driving. In theory it's optimized. In practice, you're sprinting to people's doors, double-parking, skipping bathroom breaks. The algorithm doesn't account for being a human being." },
  { intervieweeId: "p7", themeId: "algorithms", tags: ["gaming the system", "survival strategy"], text: "After three years I've learned to read the algorithms. I know when Uber will surge, I know DoorDash's hidden tip threshold, I know which Grubhub orders to reject. This knowledge is my edge—but it shouldn't have to be. The fact that you need to reverse-engineer your employer's software to make a living is absurd." },

  // Benefits
  { intervieweeId: "p1", themeId: "benefits", tags: ["no healthcare", "ACA marketplace"], text: "I'm on an ACA marketplace plan that costs me $380 a month with a $6,000 deductible. So basically I'm paying $380 a month for the privilege of still paying out of pocket for everything. Before gig work I had employer insurance. I didn't appreciate it enough." },
  { intervieweeId: "p2", themeId: "benefits", tags: ["young and uninsured", "risk"], text: "I'm 26, I just fell off my parents' insurance. I haven't signed up for anything yet because the plans I can afford don't cover much. I'm basically hoping nothing bad happens. When you're delivering food on a bike in city traffic, that's not a great strategy." },
  { intervieweeId: "p3", themeId: "benefits", tags: ["self-funded", "retirement anxiety"], text: "I pay for everything myself—health insurance, dental, my own retirement contributions. I set aside 30% of every payment for taxes and benefits. Most freelancers I know don't do that and then get destroyed at tax time. There's no safety net—you build your own or you fall." },
  { intervieweeId: "p4", themeId: "benefits", tags: ["existing coverage", "retirement"], text: "I have my pension and Medicare from my previous career, so benefits aren't an issue for me personally. But I talk to younger TaskRabbit workers who have nothing. No retirement savings, no insurance, no workers' comp. They're one injury away from financial ruin. It's unconscionable." },
  { intervieweeId: "p5", themeId: "benefits", tags: ["Medicaid gap", "working poor"], text: "I make too much for Medicaid but not enough to afford marketplace insurance. The platform doesn't offer anything. I take my kids to the community health center and pray nobody gets seriously sick. This is supposed to be the richest country in the world." },
  { intervieweeId: "p6", themeId: "benefits", tags: ["workplace injury", "no workers comp"], text: "I threw out my back lifting a package last year. No workers' comp, no disability, nothing. I was out for two weeks and burned through my savings. Amazon Flex's insurance is a joke—the deductible is so high it's basically decorative. I went back to work before I was ready because I had to." },
  { intervieweeId: "p7", themeId: "benefits", tags: ["DIY benefits", "portable benefits"], text: "I pay for my own health insurance, set aside for retirement, carry commercial auto insurance. It costs me about $900 a month before I make a single dollar. I'd love a portable benefits system that follows the worker, not the employer. That would be the single most impactful policy change." },

  // Regulation
  { intervieweeId: "p1", themeId: "regulation", tags: ["pro-regulation", "minimum standards"], text: "We need a floor, not a ceiling. I'm not asking the government to set my schedule—I'm asking them to make sure I can't earn below a living wage. Minimum pay per mile, transparent algorithms, and actual due process before deactivation. That's not radical, that's what W-2 workers have had for decades." },
  { intervieweeId: "p2", themeId: "regulation", tags: ["skeptical", "unintended consequences"], text: "I'm honestly conflicted. When Seattle passed that minimum pay ordinance for delivery drivers, the apps just raised fees and customers tipped less. My net income barely changed. I worry that regulation sounds good on paper but the platforms find ways to pass the costs to us or the customers." },
  { intervieweeId: "p3", themeId: "regulation", tags: ["light touch", "freelancer rights"], text: "As a freelancer, I'm wary of regulation that treats all gig work the same. My situation is completely different from a rideshare driver's. I don't want to be forced into an employee box. But I do want protections against wage theft, contract fraud, and platforms changing terms without notice." },
  { intervieweeId: "p4", themeId: "regulation", tags: ["common sense", "safety"], text: "At minimum, there should be safety standards. Workers' comp for on-the-job injuries, regardless of classification. Background checks that platforms actually verify. Insurance that actually covers something. These aren't controversial—they're basic. The fact that they don't exist tells you who's writing the rules." },
  { intervieweeId: "p5", themeId: "regulation", tags: ["strong regulation", "care work"], text: "Care work needs regulation desperately. Right now anyone can list themselves on Care.com with minimal vetting, and the families have almost no recourse if something goes wrong. But the workers have no protections either. We need licensing, minimum pay standards, and some kind of oversight body." },
  { intervieweeId: "p6", themeId: "regulation", tags: ["pro-regulation", "enforcement"], text: "Laws mean nothing without enforcement. California passed AB5 and the platforms just spent $200 million on Prop 22 to exempt themselves. You can regulate all you want—if the companies have enough money to buy their way out, what's the point? Enforcement is the real issue." },
  { intervieweeId: "p7", themeId: "regulation", tags: ["nuanced", "sector-specific"], text: "I think regulation needs to be sector-specific. Rideshare, delivery, freelancing, care work—these are fundamentally different. A one-size-fits-all law will help some workers and hurt others. What we need is a framework that establishes baseline rights while preserving the flexibility that actually works for some of us." },

  // Classification
  { intervieweeId: "p1", themeId: "classification", tags: ["misclassified", "control test"], text: "They say I'm independent but they set the price, they assign the rides, they can deactivate me without explanation. In what world is that independent? I can't negotiate my fare. I can't build a customer base. I'm an employee in every way except the one that would cost them money." },
  { intervieweeId: "p2", themeId: "classification", tags: ["third category", "hybrid"], text: "I don't think the employee/contractor binary works anymore. I don't want a set schedule or a boss—but I want basic protections. Some European countries are creating a third category for platform workers. That makes more sense to me than trying to shove gig work into a framework from the 1930s." },
  { intervieweeId: "p3", themeId: "classification", tags: ["true independent", "different situation"], text: "I'm a genuine independent contractor. I set my rates, choose my clients, own my work product. The problem is that platforms use my category as a shield. When Uber calls their drivers 'independent contractors,' it devalues the term for people who actually are independent. We need clearer distinctions." },
  { intervieweeId: "p4", themeId: "classification", tags: ["pragmatic", "benefits focus"], text: "I don't care what they call me. Contractor, employee, whatever. I care about what I get. If I can stay flexible AND get workers' comp and some baseline benefits, call me whatever you want. The label debate is a distraction from the actual material conditions." },
  { intervieweeId: "p5", themeId: "classification", tags: ["employee rights", "exploitation"], text: "We're employees. Full stop. The platform tells me when to show up, how much I'll be paid, and can fire me at any time. That's employment. Calling it 'independent contracting' is a legal fiction designed to save companies money. It's exploitation with better branding." },
  { intervieweeId: "p6", themeId: "classification", tags: ["misclassified", "tax burden"], text: "Being classified as a contractor means I pay both halves of Social Security and Medicare—an extra 7.65% right off the top. Amazon makes $500 billion a year and I'm subsidizing their payroll taxes. The classification isn't about flexibility, it's about shifting costs from corporations to workers." },
  { intervieweeId: "p7", themeId: "classification", tags: ["context dependent", "multi-platform"], text: "My classification should depend on the actual relationship. On Uber, I'm basically an employee—they control everything. On Grubhub, I have slightly more autonomy. It shouldn't be a blanket label. The ABC test makes sense to me: if a platform controls the work, you're an employee. Period." },

  // Organizing
  { intervieweeId: "p1", themeId: "organizing", tags: ["driver groups", "informal"], text: "I'm in three driver WhatsApp groups. That's where I learned about the deactivation appeal process, the best airport staging areas, which service centers actually help. It's not a union but it functions like one—information sharing, mutual aid, collective knowledge. The platforms hate these groups, by the way." },
  { intervieweeId: "p2", themeId: "organizing", tags: ["atomized", "hard to organize"], text: "The whole model is designed to prevent organizing. We don't share a workplace. We don't know each other. We're competing for the same orders. When there was a delivery driver strike last year, I wanted to participate but I couldn't afford to. That's the trap—the people who need collective action the most can least afford to take it." },
  { intervieweeId: "p3", themeId: "organizing", tags: ["freelancer unions", "growing movement"], text: "The Freelancers Union has been helpful for advocacy, even though it's not a traditional union. They pushed for the Freelance Isn't Free Act in New York, which requires written contracts and timely payment. That kind of targeted, sector-specific organizing makes more sense for independent workers than traditional collective bargaining." },
  { intervieweeId: "p4", themeId: "organizing", tags: ["skeptical", "old school"], text: "I was in a construction union for 30 years. Unions work when you have a stable employer and a defined workplace. Gig work has neither. I'm not anti-union but I don't see how traditional organizing translates. Maybe something new is needed—I just don't know what that looks like." },
  { intervieweeId: "p5", themeId: "organizing", tags: ["domestic workers", "intersectional"], text: "The National Domestic Workers Alliance has been incredible. They understand that care work is gendered, racialized, and deliberately excluded from labor law. They got the Domestic Workers Bill of Rights passed in several states. It's organizing that centers the most marginalized, and it works." },
  { intervieweeId: "p6", themeId: "organizing", tags: ["fear of retaliation", "surveillance"], text: "People are afraid to organize because the platform can just deactivate you. There's no 'you can't fire me for union activity' protection because we're not employees. I've seen workers in my area get deactivated right after speaking to journalists. Could be coincidence, could be retaliation. The opacity makes it impossible to know." },
  { intervieweeId: "p7", themeId: "organizing", tags: ["cross-platform solidarity", "digital tools"], text: "The most effective organizing I've seen is cross-platform. When drivers from Uber, Lyft, DoorDash, and Instacart all coordinate, the platforms can't just shift demand. The Rideshare Drivers United group has gotten real concessions. Digital tools make coordination easier—ironically, the same technology the platforms use to control us." },

  // Platform Accountability
  { intervieweeId: "p1", themeId: "platforms", tags: ["deactivation", "no due process"], text: "I was deactivated for 72 hours over a customer complaint that turned out to be fraudulent. No investigation, no hearing, no income for three days. When they reactivated me there was no apology, no compensation. Imagine if your employer could suspend you for three days based on one anonymous complaint." },
  { intervieweeId: "p2", themeId: "platforms", tags: ["customer fraud", "no support"], text: "Customers report orders as 'not delivered' to get refunds even when I have photo proof of delivery. DoorDash sides with the customer almost every time. I've had my completion rate tanked by fraudulent claims. The platform profits from the customer and sacrifices the worker. Every. Single. Time." },
  { intervieweeId: "p3", themeId: "platforms", tags: ["fee changes", "unilateral"], text: "Upwork raised their service fee from 20% to 25% overnight. No consultation, no grandfather clause for existing contracts. They framed it as 'investing in the platform.' Every platform does this—they lure you in with decent terms, build your dependence, then squeeze. It's the classic bait and switch." },
  { intervieweeId: "p4", themeId: "platforms", tags: ["mostly accountable", "small scale"], text: "TaskRabbit has been reasonably fair to me. When a client tried to scam me, their support team resolved it within a day. But I think that's because TaskRabbit is smaller and the work is higher-value. The platforms with millions of disposable workers have no incentive to treat any individual well." },
  { intervieweeId: "p5", themeId: "platforms", tags: ["safety failures", "vulnerable workers"], text: "Care.com had a massive scandal where they weren't properly vetting workers—or clients. A woman I know was sent to a home where she was harassed. The platform's response was basically 'we're a marketplace, not an employer.' They want the revenue from matching but none of the responsibility for safety." },
  { intervieweeId: "p6", themeId: "platforms", tags: ["impossible standards", "automated penalties"], text: "I got a penalty for delivering a package two minutes late to a locker. Two minutes. The system doesn't know there was construction blocking the route. It doesn't know the elevator was broken. It just sees 'late' and dings me. Automated accountability with zero context is just automated punishment." },
  { intervieweeId: "p7", themeId: "platforms", tags: ["data asymmetry", "power imbalance"], text: "The platforms know everything about us—where we drive, how fast, how long we idle, our acceptance patterns. We know almost nothing about them—how they set prices, allocate demand, decide who gets deactivated. That information asymmetry is the root of every other problem. Transparency would fix half of this." },

  // Future
  { intervieweeId: "p1", themeId: "future", tags: ["autonomous vehicles", "displacement"], text: "Uber is investing billions in self-driving cars. In five years they won't need me at all. And when they replace us, there'll be no severance, no transition assistance, nothing. We were always disposable to them. I'm trying to save money for when that happens but on these earnings it's nearly impossible." },
  { intervieweeId: "p2", themeId: "future", tags: ["regulation needed", "cautious optimism"], text: "I think regulation is coming whether the platforms like it or not. The EU is ahead of us on this. My hope is that we end up with something like portable benefits and a minimum pay standard that actually accounts for expenses. But I've learned not to hold my breath when it comes to worker protections in this country." },
  { intervieweeId: "p3", themeId: "future", tags: ["AI disruption", "adaptation"], text: "AI is going to eat freelancing alive. Design, writing, coding—all the things platforms pay humans for are getting automated. I'm already seeing clients use AI-generated designs and just hire someone to 'clean them up' for a fraction of the cost. The gig economy might be a transitional phase between human labor and AI labor." },
  { intervieweeId: "p4", themeId: "future", tags: ["niche survival", "skilled work"], text: "I think skilled, in-person gig work will survive. You can't automate plumbing or furniture assembly—at least not yet. But the low-skill platform work? Delivery drones, self-driving cars, AI customer service—all of that is coming. Workers who can't be replaced by a robot will be fine. Everyone else should be worried." },
  { intervieweeId: "p5", themeId: "future", tags: ["care economy growth", "undervalued"], text: "Care work is only going to grow as the population ages. The question is whether it'll be valued or continue to be treated as disposable. I'm optimistic that people are starting to recognize the importance of care workers—COVID made that visible. But recognition without better pay and protections is just lip service." },
  { intervieweeId: "p6", themeId: "future", tags: ["worker cooperatives", "alternative models"], text: "I'd love to see worker-owned platform cooperatives. The technology isn't the problem—it's who owns it. A driver-owned rideshare app, a worker-owned delivery platform. Take out the shareholders extracting billions and suddenly there's enough money for fair pay and benefits. It's not utopian, it's just different ownership." },
  { intervieweeId: "p7", themeId: "future", tags: ["bifurcation", "inequality"], text: "I see a split coming. Some gig workers will figure out how to make it work—multi-app strategies, niche skills, personal brands. They'll do okay. But the majority will be stuck in an increasingly automated, lower-paying race to the bottom. The gig economy is going to amplify inequality, not reduce it." },
];

export interface Wave {
  id: string;
  label: string;
  period: string;
  themeIds: string[];
}

export const waves: Wave[] = [
  { id: "wave1", label: "Wave 1", period: "Fall 2024", themeIds: ["entry", "autonomy", "income", "algorithms"] },
  { id: "wave2", label: "Wave 2", period: "Spring 2025", themeIds: ["benefits", "regulation", "classification"] },
  { id: "wave3", label: "Wave 3", period: "Winter 2026", themeIds: ["organizing", "platforms", "future"] },
];

export function getWaveForTheme(themeId: string): Wave | undefined {
  return waves.find((w) => w.themeIds.includes(themeId));
}

export function getResponsesForWave(
  waveId: string,
  intervieweeId: string
): (Response & { theme: Theme })[] {
  const wave = waves.find((w) => w.id === waveId);
  if (!wave) return [];
  return responses
    .filter((r) => r.intervieweeId === intervieweeId && wave.themeIds.includes(r.themeId))
    .map((r) => ({
      ...r,
      theme: themes.find((t) => t.id === r.themeId)!,
    }));
}

export function getResponsesForTheme(themeId: string): (Response & { interviewee: Interviewee })[] {
  return responses
    .filter((r) => r.themeId === themeId)
    .map((r) => ({
      ...r,
      interviewee: interviewees.find((i) => i.id === r.intervieweeId)!,
    }));
}

export function getResponsesForInterviewee(intervieweeId: string): (Response & { theme: Theme })[] {
  return responses
    .filter((r) => r.intervieweeId === intervieweeId)
    .map((r) => ({
      ...r,
      theme: themes.find((t) => t.id === r.themeId)!,
    }));
}

export function getAllTags(themeId: string): string[] {
  const themeTags = responses
    .filter((r) => r.themeId === themeId)
    .flatMap((r) => r.tags);
  return [...new Set(themeTags)].sort();
}
