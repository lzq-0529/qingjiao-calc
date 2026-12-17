/* QingJiao Calc — 2026 US Tax, Dual-State Arbitrage & Creator RPM Interactive Studio */
(function () {
  'use strict';

  const TAX_DATA = {"year":2026,"federal":{"k401Cap":23500,"k401CatchupCap":31000,"bonusRateLow":0.22,"bonusRateHigh":0.37,"bonusHighThreshold":1000000,"standardDeduction":{"single":16100,"married":32200,"mfs":16100,"hoh":24150},"brackets":{"single":[[12400,0.1],[50400,0.12],[105700,0.22],[201775,0.24],[256225,0.32],[640600,0.35],[null,0.37]],"married":[[24800,0.1],[100800,0.12],[211400,0.22],[403550,0.24],[512450,0.32],[768700,0.35],[null,0.37]],"mfs":[[12400,0.1],[50400,0.12],[105700,0.22],[201775,0.24],[256225,0.32],[384350,0.35],[null,0.37]],"hoh":[[17700,0.1],[67450,0.12],[105700,0.22],[201750,0.24],[256200,0.32],[640600,0.35],[null,0.37]]}},"fica":{"ssRate":0.062,"ssWageBase":176100,"medicareRate":0.0145,"addMedicareRate":0.009,"addMedicareThreshold":{"single":200000,"married":250000,"mfs":125000,"hoh":200000}},"sdi":{"CA":{"label":"CA SDI (1.2% uncapped)","items":[{"name":"CA SDI","rate":0.012,"wageCap":null,"taxCap":null}]},"WA":{"label":"WA Cares (0.58%) + WA PFML (0.52%)","items":[{"name":"WA Cares","rate":0.0058,"wageCap":null,"taxCap":null},{"name":"WA PFML","rate":0.0052,"wageCap":"ss","taxCap":null}]},"NY":{"label":"NY PFL (0.388% cap $354.53) + NY SDI ($31.20)","items":[{"name":"NY PFL","rate":0.00388,"wageCap":null,"taxCap":354.53},{"name":"NY SDI","rate":0.005,"wageCap":null,"taxCap":31.2}]},"NJ":{"label":"NJ FLI + SUI/SDI (0.425% capped)","items":[{"name":"NJ FLI + SUI/SDI","rate":0.00425,"wageCap":165400,"taxCap":null}]},"MA":{"label":"MA PFML (0.46% to SS cap)","items":[{"name":"MA PFML","rate":0.0046,"wageCap":"ss","taxCap":null}]},"CO":{"label":"CO FAMLI (0.45% to SS cap)","items":[{"name":"CO FAMLI","rate":0.0045,"wageCap":"ss","taxCap":null}]},"OR":{"label":"Paid Leave Oregon (0.60% to SS cap)","items":[{"name":"Paid Leave Oregon","rate":0.006,"wageCap":"ss","taxCap":null}]}},"localTaxes":{"NY":{"default":"none","options":[{"id":"none","name":"Rest of NY (0% \u2014 State Only)","short":"Rest of NY","type":"none"},{"id":"nyc","name":"New York City (3.078%\u20133.876% progressive)","short":"New York City","type":"progressive","base":"state_taxable","brackets":{"single":[[12000,0.03078],[25000,0.03762],[50000,0.03819],[null,0.03876]],"mfs":[[12000,0.03078],[25000,0.03762],[50000,0.03819],[null,0.03876]],"married":[[21600,0.03078],[45000,0.03762],[90000,0.03819],[null,0.03876]],"hoh":[[14400,0.03078],[30000,0.03762],[60000,0.03819],[null,0.03876]]}},{"id":"yonkers","name":"Yonkers (16.75% of NY State Tax)","short":"Yonkers","type":"pct_of_state","rate":0.1675}]},"PA":{"default":"pa_rest","options":[{"id":"pa_rest","name":"Rest of PA (1.00% est.)","short":"PA Local (1.0%)","type":"flat","base":"fica_wages","rate":0.01},{"id":"philadelphia","name":"Philadelphia (3.75%)","short":"Philadelphia (3.75%)","type":"flat","base":"fica_wages","rate":0.0375},{"id":"pittsburgh","name":"Pittsburgh (3.00%)","short":"Pittsburgh (3.00%)","type":"flat","base":"fica_wages","rate":0.03},{"id":"none","name":"None / State Only (0%)","short":"State Only","type":"none"}]},"OH":{"default":"none","options":[{"id":"none","name":"Rest of OH (0% \u2014 State Only)","short":"Rest of OH","type":"none"},{"id":"columbus","name":"Columbus (2.50%)","short":"Columbus (2.5%)","type":"flat","base":"fica_wages","rate":0.025},{"id":"cleveland","name":"Cleveland (2.50%)","short":"Cleveland (2.5%)","type":"flat","base":"fica_wages","rate":0.025},{"id":"cincinnati","name":"Cincinnati (1.80%)","short":"Cincinnati (1.8%)","type":"flat","base":"fica_wages","rate":0.018}]},"MI":{"default":"none","options":[{"id":"none","name":"Rest of MI (0% \u2014 State Only)","short":"Rest of MI","type":"none"},{"id":"detroit","name":"Detroit (2.40%)","short":"Detroit (2.4%)","type":"flat","base":"fed_agi","exempt":{"single":600,"married":1200,"mfs":600,"hoh":600},"rate":0.024},{"id":"grand_rapids","name":"Grand Rapids (1.50%)","short":"Grand Rapids (1.5%)","type":"flat","base":"fed_agi","exempt":{"single":600,"married":1200,"mfs":600,"hoh":600},"rate":0.015}]},"MD":{"default":"md_rest","options":[{"id":"md_rest","name":"Rest of MD (2.80% avg county)","short":"MD County (2.8%)","type":"flat","base":"state_taxable","rate":0.028},{"id":"md_metro","name":"Montgomery / Baltimore County (3.20%)","short":"MD Metro (3.2%)","type":"flat","base":"state_taxable","rate":0.032}]},"OR":{"default":"none","options":[{"id":"none","name":"Rest of OR (0% \u2014 State Only)","short":"Rest of OR","type":"none"},{"id":"portland_shs","name":"Portland Metro SHS (1% over $125k/$200k)","short":"Portland Metro SHS","type":"threshold_flat","base":"state_taxable_pre_fedsub","rate":0.01,"threshold":{"single":125000,"married":200000,"mfs":125000,"hoh":125000}}]},"IN":{"default":"none","options":[{"id":"none","name":"None (0% \u2014 State Only)","short":"State Only","type":"none"},{"id":"marion","name":"Marion / Avg County (2.02%)","short":"Marion County (2.02%)","type":"flat","base":"state_taxable","rate":0.0202}]}},"states":{"AK":{"name":"Alaska","slug":"alaska","type":"none","topRate":0.0,"summary":"No state personal income tax on wages or salaries.","note":"Alaska levies 0% state income tax and has no statewide sales tax."},"FL":{"name":"Florida","slug":"florida","type":"none","topRate":0.0,"summary":"Constitutionally prohibited state income tax (0%).","note":"Florida levies 0% individual income tax on W-2 wages, salaries, and creator revenue."},"NV":{"name":"Nevada","slug":"nevada","type":"none","topRate":0.0,"summary":"No state personal income tax (0%).","note":"Nevada imposes 0% personal income tax, funded primarily via sales and gaming revenues."},"NH":{"name":"New Hampshire","slug":"new-hampshire","type":"none","topRate":0.0,"summary":"0% tax on wages; Interest & Dividends tax repealed.","note":"New Hampshire levies 0% income tax on earned income and repealed its Interest & Dividends tax effective 2025."},"SD":{"name":"South Dakota","slug":"south-dakota","type":"none","topRate":0.0,"summary":"No state personal or corporate income tax (0%).","note":"South Dakota levies 0% state income tax on all individual wages and business pass-through income."},"TN":{"name":"Tennessee","slug":"tennessee","type":"none","topRate":0.0,"summary":"No state income tax on wages or investment income (0%).","note":"Tennessee eliminated its Hall Income Tax in 2021 and imposes 0% tax on salaries and freelance earnings."},"TX":{"name":"Texas","slug":"texas","type":"none","topRate":0.0,"summary":"Constitutionally banned personal income tax (0%).","note":"Texas levies 0% state income tax on wages, bonuses, RSUs, and creator income, keeping full federal take-home intact."},"WA":{"name":"Washington","slug":"washington","type":"none","topRate":0.0,"summary":"0% tax on W-2 salaries and hourly wages.","note":"Washington imposes 0% state income tax on salaries and wages (a separate 7% tax applies only to long-term capital gains above $270,000)."},"WY":{"name":"Wyoming","slug":"wyoming","type":"none","topRate":0.0,"summary":"No state personal income tax (0%).","note":"Wyoming levies 0% personal income tax alongside low sales and property tax burdens."},"AZ":{"name":"Arizona","slug":"arizona","type":"flat","rate":0.025,"topRate":0.025,"stdDed":{"single":16100,"married":32200,"hoh":24150},"summary":"2.50% flat state income tax with federal standard deduction.","note":"Arizona applies a single 2.50% flat rate to taxable income after conforming to the federal standard deduction."},"CO":{"name":"Colorado","slug":"colorado","type":"flat","rate":0.044,"topRate":0.044,"stdDed":{"single":16100,"married":32200,"hoh":24150},"summary":"4.40% flat tax calculated on federal taxable income.","note":"Colorado taxes federal taxable income at a flat 4.40% rate (4.25% in years with TABOR surplus triggers; modeled at statutory 4.40%)."},"GA":{"name":"Georgia","slug":"georgia","type":"flat","rate":0.0519,"topRate":0.0519,"stdDed":{"single":12000,"married":24000,"hoh":12000},"summary":"5.19% flat rate (2026 phased reduction) + $12k/$24k deduction.","note":"Georgia transitioned to a flat income tax structure scheduled at 5.19% for 2026 with a $12,000 single / $24,000 joint standard deduction."},"ID":{"name":"Idaho","slug":"idaho","type":"flat","rate":0.05695,"topRate":0.05695,"stdDed":{"single":16100,"married":32200,"hoh":24150},"summary":"5.695% flat rate conforming to federal standard deduction.","note":"Idaho applies a flat 5.695% rate above the federal standard deduction threshold."},"IL":{"name":"Illinois","slug":"illinois","type":"flat","rate":0.0495,"topRate":0.0495,"stdDed":{"single":2850,"married":5700,"hoh":2850},"summary":"4.95% flat income tax with $2,850 personal exemption.","note":"Illinois taxes net income at a flat 4.95% with no standard deduction (only a $2,850 personal exemption per filer)."},"IN":{"name":"Indiana","slug":"indiana","type":"flat","rate":0.0295,"topRate":0.0295,"stdDed":{"single":1000,"married":2000,"hoh":1000},"summary":"2.95% flat state rate in 2026 (county taxes may add ~1\u20132%).","note":"Indiana lowered its flat state rate to 2.95% for 2026; local county income taxes vary by county and are excluded from base state modeling."},"IA":{"name":"Iowa","slug":"iowa","type":"flat","rate":0.038,"topRate":0.038,"stdDed":{"single":16100,"married":32200,"hoh":24150},"summary":"3.80% flat state tax (modernized single-bracket rate).","note":"Iowa consolidated its brackets into a flat 3.80% individual income tax starting from federal taxable income."},"KY":{"name":"Kentucky","slug":"kentucky","type":"flat","rate":0.035,"topRate":0.035,"stdDed":{"single":3360,"married":6720,"hoh":3360},"summary":"3.50% flat income tax rate (2026 reduction from 4.0%).","note":"Kentucky reduced its flat individual income tax rate to 3.50% effective January 1, 2026."},"LA":{"name":"Louisiana","slug":"louisiana","type":"flat","rate":0.03,"topRate":0.03,"stdDed":{"single":12500,"married":25000,"hoh":12500},"summary":"3.00% flat income tax with $12,500 / $25,000 standard deduction.","note":"Louisiana replaced its progressive brackets with a flat 3.00% rate and expanded standard deductions of $12,500 (single) and $25,000 (joint)."},"MA":{"name":"Massachusetts","slug":"massachusetts","type":"flat","rate":0.05,"topRate":0.09,"stdDed":{"single":4400,"married":8800,"hoh":6800},"surtaxThreshold":1083150,"surtaxRate":0.04,"summary":"5.00% flat tax + 4% Fair Share surtax above $1.08M.","note":"Massachusetts taxes ordinary wages at 5.00% after personal exemptions, plus an additional 4.00% millionaire surtax on taxable income over ~$1,083,150."},"MI":{"name":"Michigan","slug":"michigan","type":"flat","rate":0.0425,"topRate":0.0425,"stdDed":{"single":5800,"married":11600,"hoh":5800},"summary":"4.25% flat state income tax + $5,800 personal exemption.","note":"Michigan levies a flat 4.25% state income tax; select cities such as Detroit levy separate local income taxes."},"MS":{"name":"Mississippi","slug":"mississippi","type":"flat","rate":0.04,"topRate":0.04,"stdDed":{"single":18300,"married":26600,"hoh":19400},"summary":"4.00% flat tax above first $10k + exemptions (2026 rate).","note":"Mississippi reached its 4.00% flat rate in 2026 on taxable income above the $10,000 zero-rate threshold plus standard deductions and exemptions."},"NC":{"name":"North Carolina","slug":"north-carolina","type":"flat","rate":0.0399,"topRate":0.0399,"stdDed":{"single":12750,"married":25500,"hoh":19125},"summary":"3.99% flat income tax (2026 scheduled rate cut).","note":"North Carolina lowered its flat individual income tax rate to 3.99% for 2026 with a $12,750 single / $25,500 married standard deduction."},"PA":{"name":"Pennsylvania","slug":"pennsylvania","type":"flat","rate":0.0307,"topRate":0.0307,"stdDed":{"single":0,"married":0,"hoh":0},"taxes401k":true,"summary":"3.07% flat state tax (no std deduction; taxes 401(k) deferrals).","note":"Pennsylvania levies the nation's lowest flat income tax at 3.07%, though it offers no standard deduction and includes employee 401(k) contributions in taxable wages."},"UT":{"name":"Utah","slug":"utah","type":"flat","rate":0.0455,"topRate":0.0455,"stdDed":{"single":4000,"married":8000,"hoh":6000},"summary":"4.55% flat income tax rate with taxpayer tax credit.","note":"Utah applies a 4.55% flat tax to federal AGI, partially offset by Utah's nonrefundable taxpayer tax credit modeled as an effective deduction floor."},"AL":{"name":"Alabama","slug":"alabama","type":"progressive","topRate":0.05,"stdDed":{"single":3000,"married":8500,"hoh":5200},"brackets":[[500,0.02],[3000,0.04],[null,0.05]],"summary":"Progressive 2%\u20135% brackets (5% starts at $3,000 single).","note":"Alabama levies 2%, 4%, and 5% brackets and uniquely allows a full deduction for federal income taxes paid on state returns."},"AR":{"name":"Arkansas","slug":"arkansas","type":"progressive","topRate":0.039,"stdDed":{"single":2410,"married":4820,"hoh":2410},"brackets":[[4500,0.02],[null,0.039]],"summary":"2.0% to 3.9% top rate after multi-year rate cuts.","note":"Arkansas reduced its top marginal income tax rate to 3.9% for income above $4,500."},"CA":{"name":"California","slug":"california","type":"progressive","topRate":0.133,"stdDed":{"single":5706,"married":11412,"hoh":11412},"brackets":[[10756,0.01],[25499,0.02],[40245,0.04],[55866,0.06],[70606,0.08],[360659,0.093],[432787,0.103],[721314,0.113],[null,0.123]],"surtaxThreshold":1000000,"surtaxRate":0.01,"summary":"9 progressive brackets (1%\u201312.3%) + 1% Mental Health tax over $1M.","note":"California has the highest top statutory income tax rate in the US at 13.3% (12.3% top bracket + 1% Mental Health Services Tax over $1M). Middle earners quickly hit the 9.3% bracket above $70,606 single taxable income."},"CT":{"name":"Connecticut","slug":"connecticut","type":"progressive","topRate":0.0699,"stdDed":{"single":15000,"married":24000,"hoh":19000},"brackets":[[10000,0.02],[50000,0.045],[100000,0.055],[200000,0.06],[250000,0.065],[500000,0.069],[null,0.0699]],"summary":"7 progressive brackets from 2.0% to 6.99%.","note":"Connecticut lowered its bottom two brackets to 2.0% and 4.5%, with a 6.99% top bracket above $500,000 single."},"DE":{"name":"Delaware","slug":"delaware","type":"progressive","topRate":0.066,"stdDed":{"single":3250,"married":6500,"hoh":3250},"brackets":[[2000,0.0],[5000,0.022],[10000,0.039],[20000,0.048],[25000,0.052],[60000,0.0555],[null,0.066]],"marriedMult":1.0,"hohMult":1.0,"summary":"Progressive 2.2%\u20136.6% (top rate starts at $60,000).","note":"Delaware levies 0% state sales tax, balancing revenue with a 6.6% top income tax bracket starting at $60,000 taxable income."},"DC":{"name":"Washington, D.C.","slug":"washington-dc","type":"progressive","topRate":0.1075,"stdDed":{"single":16100,"married":32200,"hoh":24150},"brackets":[[10000,0.04],[40000,0.06],[60000,0.065],[250000,0.085],[500000,0.0925],[1000000,0.0975],[null,0.1075]],"marriedMult":1.0,"hohMult":1.0,"summary":"7 progressive brackets from 4.0% to 10.75%.","note":"Washington, D.C. conforms to the federal standard deduction and applies an 8.5% bracket between $60k and $250k, rising to 10.75% above $1M."},"HI":{"name":"Hawaii","slug":"hawaii","type":"progressive","topRate":0.11,"stdDed":{"single":4400,"married":8800,"hoh":6424},"brackets":[[9600,0.014],[14400,0.032],[19200,0.055],[24000,0.064],[36000,0.068],[48000,0.072],[125000,0.076],[175000,0.079],[225000,0.0825],[275000,0.09],[325000,0.1],[null,0.11]],"summary":"12 progressive brackets from 1.4% to 11.0% (2026 expanded thresholds).","note":"Hawaii enacted phased bracket expansions and standard deduction increases across 2025\u20132031, with a top rate of 11.0%."},"KS":{"name":"Kansas","slug":"kansas","type":"progressive","topRate":0.0558,"stdDed":{"single":3605,"married":8240,"hoh":6180},"brackets":[[23000,0.052],[null,0.0558]],"summary":"Simplified 2-bracket structure: 5.20% and 5.58%.","note":"Kansas consolidated from three brackets to two: 5.20% up to $23,000 ($46,000 married) and 5.58% above."},"ME":{"name":"Maine","slug":"maine","type":"progressive","topRate":0.0715,"stdDed":{"single":16100,"married":32200,"hoh":24150},"brackets":[[26800,0.058],[63450,0.0675],[null,0.0715]],"summary":"3 brackets: 5.80%, 6.75%, and 7.15% above $63,450.","note":"Maine pairs the federal standard deduction with three progressive brackets topping out at 7.15%."},"MD":{"name":"Maryland","slug":"maryland","type":"progressive","topRate":0.0575,"stdDed":{"single":2800,"married":5600,"hoh":2800},"brackets":[[1000,0.02],[2000,0.03],[3000,0.04],[100000,0.0475],[125000,0.05],[150000,0.0525],[250000,0.055],[null,0.0575]],"summary":"State brackets 2%\u20135.75% (counties add ~2.25%\u20133.20% local tax).","note":"Maryland levies 2.0% to 5.75% at the state level; all Maryland counties and Baltimore City also collect a separate local income tax of 2.25%\u20133.20%."},"MN":{"name":"Minnesota","slug":"minnesota","type":"progressive","topRate":0.0985,"stdDed":{"single":15000,"married":30000,"hoh":22500},"brackets":[[32570,0.0535],[106990,0.068],[198630,0.0785],[null,0.0985]],"summary":"4 brackets from 5.35% to 9.85% (inflation-indexed).","note":"Minnesota has four progressive brackets starting at 5.35% and reaching 9.85% on single taxable income above $198,630."},"MO":{"name":"Missouri","slug":"missouri","type":"progressive","topRate":0.047,"stdDed":{"single":16100,"married":32200,"hoh":24150},"brackets":[[1313,0.0],[2626,0.02],[3939,0.025],[5252,0.03],[6565,0.035],[7878,0.04],[9191,0.045],[null,0.047]],"marriedMult":1.0,"hohMult":1.0,"summary":"Progressive up to 4.70% top rate (starts above $9,191).","note":"Missouri lowered its top rate to 4.70% alongside the full federal standard deduction."},"MT":{"name":"Montana","slug":"montana","type":"progressive","topRate":0.059,"stdDed":{"single":16100,"married":32200,"hoh":24150},"brackets":[[21100,0.047],[null,0.059]],"summary":"2 streamlined brackets: 4.70% and 5.90%.","note":"Montana streamlined its income tax to two brackets (4.70% and 5.90%) anchored to federal taxable income."},"NE":{"name":"Nebraska","slug":"nebraska","type":"progressive","topRate":0.0455,"stdDed":{"single":8600,"married":17200,"hoh":12650},"brackets":[[4030,0.0246],[24120,0.0351],[38870,0.0455],[null,0.0455]],"summary":"Top rate phased down to 4.55% for 2026.","note":"Nebraska's multi-year tax reform lowered the top marginal rate to 4.55% in 2026 on its path toward 3.99% by 2027."},"NJ":{"name":"New Jersey","slug":"new-jersey","type":"progressive","topRate":0.1075,"stdDed":{"single":1000,"married":2000,"hoh":1000},"brackets":[[20000,0.014],[35000,0.0175],[40000,0.035],[75000,0.05525],[500000,0.0637],[1000000,0.0897],[null,0.1075]],"summary":"7 brackets from 1.40% to 10.75% (6.37% across $75k\u2013$500k).","note":"New Jersey has no standard deduction (only a $1,000 personal exemption) and levies 6.37% between $75k and $500k single, rising to 10.75% over $1M."},"NM":{"name":"New Mexico","slug":"new-mexico","type":"progressive","topRate":0.059,"stdDed":{"single":16100,"married":32200,"hoh":24150},"brackets":[[5500,0.015],[16500,0.032],[33500,0.043],[66500,0.047],[210000,0.049],[null,0.059]],"summary":"Updated 6 brackets from 1.50% to 5.90%.","note":"New Mexico reformed its lower and middle brackets in 2025, keeping rates at or below 4.9% up to $210,000 single."},"NY":{"name":"New York","slug":"new-york","type":"progressive","topRate":0.109,"stdDed":{"single":8000,"married":16050,"hoh":11200},"brackets":[[8500,0.04],[11700,0.045],[13900,0.0525],[80650,0.055],[215400,0.06],[1077550,0.0685],[5000000,0.0965],[25000000,0.103],[null,0.109]],"summary":"State brackets 4.0%\u201310.9% (NYC residents pay ~3.08%\u20133.88% extra).","note":"New York State taxes middle incomes at 5.5%\u20136.0% and high earners up to 10.9%. New York City residents owe an additional 3.078%\u20133.876% city income tax."},"ND":{"name":"North Dakota","slug":"north-dakota","type":"progressive","topRate":0.025,"stdDed":{"single":16100,"married":32200,"hoh":24150},"brackets":[[48475,0.0],[244825,0.0195],[null,0.025]],"summary":"0% up to $48,475 taxable; ultra-low 1.95%\u20132.50% above.","note":"North Dakota exempts the first $48,475 of single taxable income ($80,975 married) at 0% and caps its top rate at just 2.50%."},"OH":{"name":"Ohio","slug":"ohio","type":"progressive","topRate":0.0275,"stdDed":{"single":2400,"married":4800,"hoh":2400},"brackets":[[26050,0.0],[null,0.0275]],"marriedMult":1.0,"hohMult":1.0,"summary":"0% under $26,050; unified 2.75% flat bracket above (2026).","note":"Ohio completed its transition to a single 2.75% non-zero bracket above $26,050 in 2026; municipal income taxes (~1%\u20132.5%) may apply locally."},"OK":{"name":"Oklahoma","slug":"oklahoma","type":"progressive","topRate":0.0475,"stdDed":{"single":6350,"married":12700,"hoh":9350},"brackets":[[1000,0.0025],[2500,0.0075],[3750,0.0175],[4900,0.0275],[7200,0.0375],[null,0.0475]],"summary":"6 brackets from 0.25% to 4.75% (top rate starts at $7,200).","note":"Oklahoma reaches its 4.75% top rate quickly at $7,200 single taxable income ($12,200 married)."},"OR":{"name":"Oregon","slug":"oregon","type":"progressive","topRate":0.099,"stdDed":{"single":2835,"married":5670,"hoh":4560},"fedSubCap":8500,"brackets":[[4400,0.0475],[11050,0.0675],[125000,0.0875],[null,0.099]],"summary":"4.75%\u20139.90% progressive (8.75% starts at $11k; 0% sales tax).","note":"Oregon charges 0% sales tax but taxes wages at 8.75% above $11,050 and 9.90% above $125,000, offset slightly by a federal tax subtraction (up to $8,500)."},"RI":{"name":"Rhode Island","slug":"rhode-island","type":"progressive","topRate":0.0599,"stdDed":{"single":10900,"married":21800,"hoh":16350},"brackets":[[79900,0.0375],[181650,0.0475],[null,0.0599]],"marriedMult":1.0,"hohMult":1.0,"summary":"3 brackets: 3.75%, 4.75%, and 5.99% above $181,650.","note":"Rhode Island applies three progressive brackets with an inflation-indexed standard deduction."},"SC":{"name":"South Carolina","slug":"south-carolina","type":"progressive","topRate":0.06,"stdDed":{"single":16100,"married":32200,"hoh":24150},"brackets":[[3560,0.0],[17830,0.03],[null,0.06]],"marriedMult":1.0,"hohMult":1.0,"summary":"0% / 3.0% / 6.0% top rate (2026 phased reduction).","note":"South Carolina lowered its top bracket to 6.0% while conforming to the federal standard deduction."},"VT":{"name":"Vermont","slug":"vermont","type":"progressive","topRate":0.0875,"stdDed":{"single":7400,"married":14800,"hoh":11100},"brackets":[[47900,0.0335],[116000,0.066],[242000,0.076],[null,0.0875]],"summary":"4 brackets from 3.35% to 8.75%.","note":"Vermont levies progressive rates starting at 3.35% and rising to 8.75% on taxable income above $242,000 single."},"VA":{"name":"Virginia","slug":"virginia","type":"progressive","topRate":0.0575,"stdDed":{"single":8500,"married":17000,"hoh":8500},"brackets":[[3000,0.02],[5000,0.03],[17000,0.05],[null,0.0575]],"marriedMult":1.0,"hohMult":1.0,"summary":"2%\u20135.75% brackets (5.75% applies above $17,000 taxable).","note":"Virginia pairs an $8,500 single / $17,000 married standard deduction with a 5.75% top rate starting at $17,000 taxable income."},"WV":{"name":"West Virginia","slug":"west-virginia","type":"progressive","topRate":0.0482,"stdDed":{"single":2000,"married":4000,"hoh":2000},"brackets":[[10000,0.0222],[25000,0.0296],[40000,0.0333],[60000,0.0444],[null,0.0482]],"marriedMult":1.0,"hohMult":1.0,"summary":"5 reduced brackets from 2.22% to 4.82%.","note":"West Virginia enacted successive across-the-board rate cuts bringing its top bracket down to 4.82%."},"WI":{"name":"Wisconsin","slug":"wisconsin","type":"progressive","topRate":0.0765,"stdDed":{"single":13560,"married":25110,"hoh":17510},"brackets":[[14680,0.035],[29370,0.044],[323290,0.053],[null,0.0765]],"summary":"4 brackets from 3.50% to 7.65% (wide 5.30% middle bracket).","note":"Wisconsin taxes most middle- and upper-middle earners in its wide 5.30% bracket, jumping to 7.65% only above $323,290 single."}}};
  const CREATOR_DATA = {"platforms":{"youtube_long":{"name":"YouTube Long-Form","shortName":"YouTube Long","baseRpm":4.5,"unit":"views","desc":"AdSense mid-roll + pre-roll RPM (55% creator share after YouTube cut)."},"youtube_shorts":{"name":"YouTube Shorts","shortName":"YT Shorts","baseRpm":0.07,"unit":"views","desc":"Shorts Feed ad revenue pool (45% creator share after music licensing)."},"tiktok_rewards":{"name":"TikTok Creator Rewards","shortName":"TikTok Rewards","baseRpm":0.85,"unit":"qualified views","desc":"1-minute+ original videos qualified for TikTok Creator Rewards Program."},"instagram_reels":{"name":"Instagram Reels","shortName":"IG Reels","baseRpm":0.38,"unit":"views","desc":"Blended Meta bonus + in-reel overlay ad & affiliate effective RPM."},"twitch_live":{"name":"Twitch Live","shortName":"Twitch Live","baseRpm":2.8,"unit":"live impressions","desc":"Blended ad CPM (3 min/hr pre/mid-roll) + Bits/Sub effective view RPM."},"web_display":{"name":"Web Display / Adsterra CPM","shortName":"Web CPM","baseRpm":3.4,"unit":"pageviews","desc":"Programmatic display, native banners (Adsterra/Mediavine/AdSense) RPM."}},"niches":{"finance":{"name":"Finance & Investing","mult":2.8},"real_estate":{"name":"Real Estate & Legal","mult":2.55},"business":{"name":"Business & B2B SaaS","mult":2.35},"ai_tech":{"name":"AI, Dev & Tech","mult":2.1},"education":{"name":"Education & Tutorials","mult":1.35},"lifestyle":{"name":"Lifestyle & Vlogs","mult":1.0},"gaming":{"name":"Gaming & Esports","mult":0.68},"entertainment":{"name":"Entertainment & Memes","mult":0.55}}};
  const SEARCH_INDEX = [{"t":"QingJiao Calc \u2014 US Tax, Arbitrage & Creator Studio","u":"/","c":"state","m":"3 Flagship Studios","k":"home salary paycheck federal 2026 calculator","p":100},{"t":"Alabama Salary & Tax Calculator (2026)","u":"/alabama-salary-calculator/","c":"state","m":"AL \u00b7 Up to 5.0%","k":"Alabama AL paycheck income tax state","p":60},{"t":"Alaska Salary & Tax Calculator (2026)","u":"/alaska-salary-calculator/","c":"state","m":"AK \u00b7 0% State Tax","k":"Alaska AK paycheck income tax state","p":60},{"t":"Arizona Salary & Tax Calculator (2026)","u":"/arizona-salary-calculator/","c":"state","m":"AZ \u00b7 2.50% Flat","k":"Arizona AZ paycheck income tax state","p":60},{"t":"Arkansas Salary & Tax Calculator (2026)","u":"/arkansas-salary-calculator/","c":"state","m":"AR \u00b7 Up to 3.9%","k":"Arkansas AR paycheck income tax state","p":60},{"t":"California Salary & Tax Calculator (2026)","u":"/california-salary-calculator/","c":"state","m":"CA \u00b7 Up to 13.3%","k":"California CA paycheck income tax state","p":85},{"t":"Colorado Salary & Tax Calculator (2026)","u":"/colorado-salary-calculator/","c":"state","m":"CO \u00b7 4.40% Flat","k":"Colorado CO paycheck income tax state","p":85},{"t":"Connecticut Salary & Tax Calculator (2026)","u":"/connecticut-salary-calculator/","c":"state","m":"CT \u00b7 Up to 7.0%","k":"Connecticut CT paycheck income tax state","p":60},{"t":"Delaware Salary & Tax Calculator (2026)","u":"/delaware-salary-calculator/","c":"state","m":"DE \u00b7 Up to 6.6%","k":"Delaware DE paycheck income tax state","p":60},{"t":"Florida Salary & Tax Calculator (2026)","u":"/florida-salary-calculator/","c":"state","m":"FL \u00b7 0% State Tax","k":"Florida FL paycheck income tax state","p":85},{"t":"Georgia Salary & Tax Calculator (2026)","u":"/georgia-salary-calculator/","c":"state","m":"GA \u00b7 5.19% Flat","k":"Georgia GA paycheck income tax state","p":85},{"t":"Hawaii Salary & Tax Calculator (2026)","u":"/hawaii-salary-calculator/","c":"state","m":"HI \u00b7 Up to 11.0%","k":"Hawaii HI paycheck income tax state","p":60},{"t":"Idaho Salary & Tax Calculator (2026)","u":"/idaho-salary-calculator/","c":"state","m":"ID \u00b7 5.70% Flat","k":"Idaho ID paycheck income tax state","p":60},{"t":"Illinois Salary & Tax Calculator (2026)","u":"/illinois-salary-calculator/","c":"state","m":"IL \u00b7 4.95% Flat","k":"Illinois IL paycheck income tax state","p":85},{"t":"Indiana Salary & Tax Calculator (2026)","u":"/indiana-salary-calculator/","c":"state","m":"IN \u00b7 2.95% Flat","k":"Indiana IN paycheck income tax state","p":60},{"t":"Iowa Salary & Tax Calculator (2026)","u":"/iowa-salary-calculator/","c":"state","m":"IA \u00b7 3.80% Flat","k":"Iowa IA paycheck income tax state","p":60},{"t":"Kansas Salary & Tax Calculator (2026)","u":"/kansas-salary-calculator/","c":"state","m":"KS \u00b7 Up to 5.6%","k":"Kansas KS paycheck income tax state","p":60},{"t":"Kentucky Salary & Tax Calculator (2026)","u":"/kentucky-salary-calculator/","c":"state","m":"KY \u00b7 3.50% Flat","k":"Kentucky KY paycheck income tax state","p":60},{"t":"Louisiana Salary & Tax Calculator (2026)","u":"/louisiana-salary-calculator/","c":"state","m":"LA \u00b7 3.00% Flat","k":"Louisiana LA paycheck income tax state","p":60},{"t":"Maine Salary & Tax Calculator (2026)","u":"/maine-salary-calculator/","c":"state","m":"ME \u00b7 Up to 7.1%","k":"Maine ME paycheck income tax state","p":60},{"t":"Maryland Salary & Tax Calculator (2026)","u":"/maryland-salary-calculator/","c":"state","m":"MD \u00b7 Up to 5.8%","k":"Maryland MD paycheck income tax state","p":60},{"t":"Massachusetts Salary & Tax Calculator (2026)","u":"/massachusetts-salary-calculator/","c":"state","m":"MA \u00b7 5.00% Flat","k":"Massachusetts MA paycheck income tax state","p":85},{"t":"Michigan Salary & Tax Calculator (2026)","u":"/michigan-salary-calculator/","c":"state","m":"MI \u00b7 4.25% Flat","k":"Michigan MI paycheck income tax state","p":60},{"t":"Minnesota Salary & Tax Calculator (2026)","u":"/minnesota-salary-calculator/","c":"state","m":"MN \u00b7 Up to 9.8%","k":"Minnesota MN paycheck income tax state","p":60},{"t":"Mississippi Salary & Tax Calculator (2026)","u":"/mississippi-salary-calculator/","c":"state","m":"MS \u00b7 4.00% Flat","k":"Mississippi MS paycheck income tax state","p":60},{"t":"Missouri Salary & Tax Calculator (2026)","u":"/missouri-salary-calculator/","c":"state","m":"MO \u00b7 Up to 4.7%","k":"Missouri MO paycheck income tax state","p":60},{"t":"Montana Salary & Tax Calculator (2026)","u":"/montana-salary-calculator/","c":"state","m":"MT \u00b7 Up to 5.9%","k":"Montana MT paycheck income tax state","p":60},{"t":"Nebraska Salary & Tax Calculator (2026)","u":"/nebraska-salary-calculator/","c":"state","m":"NE \u00b7 Up to 4.5%","k":"Nebraska NE paycheck income tax state","p":60},{"t":"Nevada Salary & Tax Calculator (2026)","u":"/nevada-salary-calculator/","c":"state","m":"NV \u00b7 0% State Tax","k":"Nevada NV paycheck income tax state","p":60},{"t":"New Hampshire Salary & Tax Calculator (2026)","u":"/new-hampshire-salary-calculator/","c":"state","m":"NH \u00b7 0% State Tax","k":"New Hampshire NH paycheck income tax state","p":60},{"t":"New Jersey Salary & Tax Calculator (2026)","u":"/new-jersey-salary-calculator/","c":"state","m":"NJ \u00b7 Up to 10.8%","k":"New Jersey NJ paycheck income tax state","p":85},{"t":"New Mexico Salary & Tax Calculator (2026)","u":"/new-mexico-salary-calculator/","c":"state","m":"NM \u00b7 Up to 5.9%","k":"New Mexico NM paycheck income tax state","p":60},{"t":"New York Salary & Tax Calculator (2026)","u":"/new-york-salary-calculator/","c":"state","m":"NY \u00b7 Up to 10.9%","k":"New York NY paycheck income tax state","p":85},{"t":"North Carolina Salary & Tax Calculator (2026)","u":"/north-carolina-salary-calculator/","c":"state","m":"NC \u00b7 3.99% Flat","k":"North Carolina NC paycheck income tax state","p":60},{"t":"North Dakota Salary & Tax Calculator (2026)","u":"/north-dakota-salary-calculator/","c":"state","m":"ND \u00b7 Up to 2.5%","k":"North Dakota ND paycheck income tax state","p":60},{"t":"Ohio Salary & Tax Calculator (2026)","u":"/ohio-salary-calculator/","c":"state","m":"OH \u00b7 Up to 2.8%","k":"Ohio OH paycheck income tax state","p":60},{"t":"Oklahoma Salary & Tax Calculator (2026)","u":"/oklahoma-salary-calculator/","c":"state","m":"OK \u00b7 Up to 4.8%","k":"Oklahoma OK paycheck income tax state","p":60},{"t":"Oregon Salary & Tax Calculator (2026)","u":"/oregon-salary-calculator/","c":"state","m":"OR \u00b7 Up to 9.9%","k":"Oregon OR paycheck income tax state","p":60},{"t":"Pennsylvania Salary & Tax Calculator (2026)","u":"/pennsylvania-salary-calculator/","c":"state","m":"PA \u00b7 3.07% Flat","k":"Pennsylvania PA paycheck income tax state","p":60},{"t":"Rhode Island Salary & Tax Calculator (2026)","u":"/rhode-island-salary-calculator/","c":"state","m":"RI \u00b7 Up to 6.0%","k":"Rhode Island RI paycheck income tax state","p":60},{"t":"South Carolina Salary & Tax Calculator (2026)","u":"/south-carolina-salary-calculator/","c":"state","m":"SC \u00b7 Up to 6.0%","k":"South Carolina SC paycheck income tax state","p":60},{"t":"South Dakota Salary & Tax Calculator (2026)","u":"/south-dakota-salary-calculator/","c":"state","m":"SD \u00b7 0% State Tax","k":"South Dakota SD paycheck income tax state","p":60},{"t":"Tennessee Salary & Tax Calculator (2026)","u":"/tennessee-salary-calculator/","c":"state","m":"TN \u00b7 0% State Tax","k":"Tennessee TN paycheck income tax state","p":60},{"t":"Texas Salary & Tax Calculator (2026)","u":"/texas-salary-calculator/","c":"state","m":"TX \u00b7 0% State Tax","k":"Texas TX paycheck income tax state","p":85},{"t":"Utah Salary & Tax Calculator (2026)","u":"/utah-salary-calculator/","c":"state","m":"UT \u00b7 4.55% Flat","k":"Utah UT paycheck income tax state","p":60},{"t":"Vermont Salary & Tax Calculator (2026)","u":"/vermont-salary-calculator/","c":"state","m":"VT \u00b7 Up to 8.8%","k":"Vermont VT paycheck income tax state","p":60},{"t":"Virginia Salary & Tax Calculator (2026)","u":"/virginia-salary-calculator/","c":"state","m":"VA \u00b7 Up to 5.8%","k":"Virginia VA paycheck income tax state","p":60},{"t":"Washington Salary & Tax Calculator (2026)","u":"/washington-salary-calculator/","c":"state","m":"WA \u00b7 0% State Tax","k":"Washington WA paycheck income tax state","p":85},{"t":"Washington, D.C. Salary & Tax Calculator (2026)","u":"/washington-dc-salary-calculator/","c":"state","m":"DC \u00b7 Up to 10.8%","k":"Washington, D.C. DC paycheck income tax state","p":60},{"t":"West Virginia Salary & Tax Calculator (2026)","u":"/west-virginia-salary-calculator/","c":"state","m":"WV \u00b7 Up to 4.8%","k":"West Virginia WV paycheck income tax state","p":60},{"t":"Wisconsin Salary & Tax Calculator (2026)","u":"/wisconsin-salary-calculator/","c":"state","m":"WI \u00b7 Up to 7.6%","k":"Wisconsin WI paycheck income tax state","p":60},{"t":"Wyoming Salary & Tax Calculator (2026)","u":"/wyoming-salary-calculator/","c":"state","m":"WY \u00b7 0% State Tax","k":"Wyoming WY paycheck income tax state","p":60},{"t":"$50,000 Salary After Tax in California","u":"/50k-salary-after-tax-california/","c":"salary","m":"Net $40,520/yr","k":"50k 50000 California CA take home paycheck","p":50},{"t":"$75,000 Salary After Tax in California","u":"/75k-salary-after-tax-california/","c":"salary","m":"Net $57,689/yr","k":"75k 75000 California CA take home paycheck","p":50},{"t":"$100,000 Salary After Tax in California","u":"/100k-salary-after-tax-california/","c":"salary","m":"Net $72,668/yr","k":"100k 100000 California CA take home paycheck","p":75},{"t":"$120,000 Salary After Tax in California","u":"/120k-salary-after-tax-california/","c":"salary","m":"Net $84,638/yr","k":"120k 120000 California CA take home paycheck","p":50},{"t":"$150,000 Salary After Tax in California","u":"/150k-salary-after-tax-california/","c":"salary","m":"Net $102,029/yr","k":"150k 150000 California CA take home paycheck","p":50},{"t":"$200,000 Salary After Tax in California","u":"/200k-salary-after-tax-california/","c":"salary","m":"Net $132,436/yr","k":"200k 200000 California CA take home paycheck","p":50},{"t":"$20 an Hour After Tax in California","u":"/20-an-hour-after-tax-california/","c":"hourly","m":"Net $34,288/yr","k":"$20 hour hourly wage California CA take home","p":45},{"t":"$25 an Hour After Tax in California","u":"/25-an-hour-after-tax-california/","c":"hourly","m":"Net $41,983/yr","k":"$25 hour hourly wage California CA take home","p":45},{"t":"$30 an Hour After Tax in California","u":"/30-an-hour-after-tax-california/","c":"hourly","m":"Net $49,574/yr","k":"$30 hour hourly wage California CA take home","p":45},{"t":"$35 an Hour After Tax in California","u":"/35-an-hour-after-tax-california/","c":"hourly","m":"Net $56,343/yr","k":"$35 hour hourly wage California CA take home","p":45},{"t":"$50 an Hour After Tax in California","u":"/50-an-hour-after-tax-california/","c":"hourly","m":"Net $75,062/yr","k":"$50 hour hourly wage California CA take home","p":45},{"t":"$50,000 Salary After Tax in Texas","u":"/50k-salary-after-tax-texas/","c":"salary","m":"Net $42,355/yr","k":"50k 50000 Texas TX take home paycheck","p":50},{"t":"$75,000 Salary After Tax in Texas","u":"/75k-salary-after-tax-texas/","c":"salary","m":"Net $61,592/yr","k":"75k 75000 Texas TX take home paycheck","p":50},{"t":"$100,000 Salary After Tax in Texas","u":"/100k-salary-after-tax-texas/","c":"salary","m":"Net $79,180/yr","k":"100k 100000 Texas TX take home paycheck","p":75},{"t":"$120,000 Salary After Tax in Texas","u":"/120k-salary-after-tax-texas/","c":"salary","m":"Net $93,250/yr","k":"120k 120000 Texas TX take home paycheck","p":50},{"t":"$150,000 Salary After Tax in Texas","u":"/150k-salary-after-tax-texas/","c":"salary","m":"Net $113,791/yr","k":"150k 150000 Texas TX take home paycheck","p":50},{"t":"$200,000 Salary After Tax in Texas","u":"/200k-salary-after-tax-texas/","c":"salary","m":"Net $149,448/yr","k":"200k 200000 Texas TX take home paycheck","p":50},{"t":"$20 an Hour After Tax in Texas","u":"/20-an-hour-after-tax-texas/","c":"hourly","m":"Net $35,606/yr","k":"$20 hour hourly wage Texas TX take home","p":45},{"t":"$25 an Hour After Tax in Texas","u":"/25-an-hour-after-tax-texas/","c":"hourly","m":"Net $43,962/yr","k":"$25 hour hourly wage Texas TX take home","p":45},{"t":"$30 an Hour After Tax in Texas","u":"/30-an-hour-after-tax-texas/","c":"hourly","m":"Net $52,318/yr","k":"$30 hour hourly wage Texas TX take home","p":45},{"t":"$35 an Hour After Tax in Texas","u":"/35-an-hour-after-tax-texas/","c":"hourly","m":"Net $60,045/yr","k":"$35 hour hourly wage Texas TX take home","p":45},{"t":"$50 an Hour After Tax in Texas","u":"/50-an-hour-after-tax-texas/","c":"hourly","m":"Net $81,994/yr","k":"$50 hour hourly wage Texas TX take home","p":45},{"t":"$50,000 Salary After Tax in New York","u":"/50k-salary-after-tax-new-york/","c":"salary","m":"Net $39,985/yr","k":"50k 50000 New York NY take home paycheck","p":50},{"t":"$75,000 Salary After Tax in New York","u":"/75k-salary-after-tax-new-york/","c":"salary","m":"Net $57,750/yr","k":"75k 75000 New York NY take home paycheck","p":50},{"t":"$100,000 Salary After Tax in New York","u":"/100k-salary-after-tax-new-york/","c":"salary","m":"Net $73,843/yr","k":"100k 100000 New York NY take home paycheck","p":75},{"t":"$120,000 Salary After Tax in New York","u":"/120k-salary-after-tax-new-york/","c":"salary","m":"Net $86,713/yr","k":"120k 120000 New York NY take home paycheck","p":50},{"t":"$150,000 Salary After Tax in New York","u":"/150k-salary-after-tax-new-york/","c":"salary","m":"Net $105,454/yr","k":"150k 150000 New York NY take home paycheck","p":50},{"t":"$200,000 Salary After Tax in New York","u":"/200k-salary-after-tax-new-york/","c":"salary","m":"Net $138,110/yr","k":"200k 200000 New York NY take home paycheck","p":50},{"t":"$20 an Hour After Tax in New York","u":"/20-an-hour-after-tax-new-york/","c":"hourly","m":"Net $33,730/yr","k":"$20 hour hourly wage New York NY take home","p":45},{"t":"$25 an Hour After Tax in New York","u":"/25-an-hour-after-tax-new-york/","c":"hourly","m":"Net $41,474/yr","k":"$25 hour hourly wage New York NY take home","p":45},{"t":"$30 an Hour After Tax in New York","u":"/30-an-hour-after-tax-new-york/","c":"hourly","m":"Net $49,218/yr","k":"$30 hour hourly wage New York NY take home","p":45},{"t":"$35 an Hour After Tax in New York","u":"/35-an-hour-after-tax-new-york/","c":"hourly","m":"Net $56,332/yr","k":"$35 hour hourly wage New York NY take home","p":45},{"t":"$50 an Hour After Tax in New York","u":"/50-an-hour-after-tax-new-york/","c":"hourly","m":"Net $76,417/yr","k":"$50 hour hourly wage New York NY take home","p":45},{"t":"$50,000 Salary After Tax in Florida","u":"/50k-salary-after-tax-florida/","c":"salary","m":"Net $42,355/yr","k":"50k 50000 Florida FL take home paycheck","p":50},{"t":"$75,000 Salary After Tax in Florida","u":"/75k-salary-after-tax-florida/","c":"salary","m":"Net $61,592/yr","k":"75k 75000 Florida FL take home paycheck","p":50},{"t":"$100,000 Salary After Tax in Florida","u":"/100k-salary-after-tax-florida/","c":"salary","m":"Net $79,180/yr","k":"100k 100000 Florida FL take home paycheck","p":75},{"t":"$120,000 Salary After Tax in Florida","u":"/120k-salary-after-tax-florida/","c":"salary","m":"Net $93,250/yr","k":"120k 120000 Florida FL take home paycheck","p":50},{"t":"$150,000 Salary After Tax in Florida","u":"/150k-salary-after-tax-florida/","c":"salary","m":"Net $113,791/yr","k":"150k 150000 Florida FL take home paycheck","p":50},{"t":"$200,000 Salary After Tax in Florida","u":"/200k-salary-after-tax-florida/","c":"salary","m":"Net $149,448/yr","k":"200k 200000 Florida FL take home paycheck","p":50},{"t":"$20 an Hour After Tax in Florida","u":"/20-an-hour-after-tax-florida/","c":"hourly","m":"Net $35,606/yr","k":"$20 hour hourly wage Florida FL take home","p":45},{"t":"$25 an Hour After Tax in Florida","u":"/25-an-hour-after-tax-florida/","c":"hourly","m":"Net $43,962/yr","k":"$25 hour hourly wage Florida FL take home","p":45},{"t":"$30 an Hour After Tax in Florida","u":"/30-an-hour-after-tax-florida/","c":"hourly","m":"Net $52,318/yr","k":"$30 hour hourly wage Florida FL take home","p":45},{"t":"$35 an Hour After Tax in Florida","u":"/35-an-hour-after-tax-florida/","c":"hourly","m":"Net $60,045/yr","k":"$35 hour hourly wage Florida FL take home","p":45},{"t":"$50 an Hour After Tax in Florida","u":"/50-an-hour-after-tax-florida/","c":"hourly","m":"Net $81,994/yr","k":"$50 hour hourly wage Florida FL take home","p":45},{"t":"$50,000 Salary After Tax in Washington","u":"/50k-salary-after-tax-washington/","c":"salary","m":"Net $41,805/yr","k":"50k 50000 Washington WA take home paycheck","p":50},{"t":"$75,000 Salary After Tax in Washington","u":"/75k-salary-after-tax-washington/","c":"salary","m":"Net $60,768/yr","k":"75k 75000 Washington WA take home paycheck","p":50},{"t":"$100,000 Salary After Tax in Washington","u":"/100k-salary-after-tax-washington/","c":"salary","m":"Net $78,080/yr","k":"100k 100000 Washington WA take home paycheck","p":75},{"t":"$120,000 Salary After Tax in Washington","u":"/120k-salary-after-tax-washington/","c":"salary","m":"Net $91,930/yr","k":"120k 120000 Washington WA take home paycheck","p":50},{"t":"$150,000 Salary After Tax in Washington","u":"/150k-salary-after-tax-washington/","c":"salary","m":"Net $112,141/yr","k":"150k 150000 Washington WA take home paycheck","p":50},{"t":"$200,000 Salary After Tax in Washington","u":"/200k-salary-after-tax-washington/","c":"salary","m":"Net $147,372/yr","k":"200k 200000 Washington WA take home paycheck","p":50},{"t":"$20 an Hour After Tax in Washington","u":"/20-an-hour-after-tax-washington/","c":"hourly","m":"Net $35,148/yr","k":"$20 hour hourly wage Washington WA take home","p":45},{"t":"$25 an Hour After Tax in Washington","u":"/25-an-hour-after-tax-washington/","c":"hourly","m":"Net $43,390/yr","k":"$25 hour hourly wage Washington WA take home","p":45},{"t":"$30 an Hour After Tax in Washington","u":"/30-an-hour-after-tax-washington/","c":"hourly","m":"Net $51,632/yr","k":"$30 hour hourly wage Washington WA take home","p":45},{"t":"$35 an Hour After Tax in Washington","u":"/35-an-hour-after-tax-washington/","c":"hourly","m":"Net $59,244/yr","k":"$35 hour hourly wage Washington WA take home","p":45},{"t":"$50 an Hour After Tax in Washington","u":"/50-an-hour-after-tax-washington/","c":"hourly","m":"Net $80,850/yr","k":"$50 hour hourly wage Washington WA take home","p":45},{"t":"$50,000 Salary After Tax in Illinois","u":"/50k-salary-after-tax-illinois/","c":"salary","m":"Net $40,021/yr","k":"50k 50000 Illinois IL take home paycheck","p":50},{"t":"$75,000 Salary After Tax in Illinois","u":"/75k-salary-after-tax-illinois/","c":"salary","m":"Net $58,021/yr","k":"75k 75000 Illinois IL take home paycheck","p":50},{"t":"$100,000 Salary After Tax in Illinois","u":"/100k-salary-after-tax-illinois/","c":"salary","m":"Net $74,371/yr","k":"100k 100000 Illinois IL take home paycheck","p":75},{"t":"$120,000 Salary After Tax in Illinois","u":"/120k-salary-after-tax-illinois/","c":"salary","m":"Net $87,451/yr","k":"120k 120000 Illinois IL take home paycheck","p":50},{"t":"$150,000 Salary After Tax in Illinois","u":"/150k-salary-after-tax-illinois/","c":"salary","m":"Net $106,507/yr","k":"150k 150000 Illinois IL take home paycheck","p":50},{"t":"$200,000 Salary After Tax in Illinois","u":"/200k-salary-after-tax-illinois/","c":"salary","m":"Net $139,689/yr","k":"200k 200000 Illinois IL take home paycheck","p":50},{"t":"$20 an Hour After Tax in Illinois","u":"/20-an-hour-after-tax-illinois/","c":"hourly","m":"Net $33,687/yr","k":"$20 hour hourly wage Illinois IL take home","p":45},{"t":"$25 an Hour After Tax in Illinois","u":"/25-an-hour-after-tax-illinois/","c":"hourly","m":"Net $41,529/yr","k":"$25 hour hourly wage Illinois IL take home","p":45},{"t":"$30 an Hour After Tax in Illinois","u":"/30-an-hour-after-tax-illinois/","c":"hourly","m":"Net $49,371/yr","k":"$30 hour hourly wage Illinois IL take home","p":45},{"t":"$35 an Hour After Tax in Illinois","u":"/35-an-hour-after-tax-illinois/","c":"hourly","m":"Net $56,582/yr","k":"$35 hour hourly wage Illinois IL take home","p":45},{"t":"$50 an Hour After Tax in Illinois","u":"/50-an-hour-after-tax-illinois/","c":"hourly","m":"Net $76,987/yr","k":"$50 hour hourly wage Illinois IL take home","p":45},{"t":"$50,000 Salary After Tax in New Jersey","u":"/50k-salary-after-tax-new-jersey/","c":"salary","m":"Net $40,928/yr","k":"50k 50000 New Jersey NJ take home paycheck","p":50},{"t":"$75,000 Salary After Tax in New Jersey","u":"/75k-salary-after-tax-new-jersey/","c":"salary","m":"Net $58,678/yr","k":"75k 75000 New Jersey NJ take home paycheck","p":50},{"t":"$100,000 Salary After Tax in New Jersey","u":"/100k-salary-after-tax-new-jersey/","c":"salary","m":"Net $74,575/yr","k":"100k 100000 New Jersey NJ take home paycheck","p":75},{"t":"$120,000 Salary After Tax in New Jersey","u":"/120k-salary-after-tax-new-jersey/","c":"salary","m":"Net $87,286/yr","k":"120k 120000 New Jersey NJ take home paycheck","p":50},{"t":"$150,000 Salary After Tax in New Jersey","u":"/150k-salary-after-tax-new-jersey/","c":"salary","m":"Net $105,788/yr","k":"150k 150000 New Jersey NJ take home paycheck","p":50},{"t":"$200,000 Salary After Tax in New Jersey","u":"/200k-salary-after-tax-new-jersey/","c":"salary","m":"Net $138,195/yr","k":"200k 200000 New Jersey NJ take home paycheck","p":50},{"t":"$20 an Hour After Tax in New Jersey","u":"/20-an-hour-after-tax-new-jersey/","c":"hourly","m":"Net $34,678/yr","k":"$20 hour hourly wage New Jersey NJ take home","p":45},{"t":"$25 an Hour After Tax in New Jersey","u":"/25-an-hour-after-tax-new-jersey/","c":"hourly","m":"Net $42,416/yr","k":"$25 hour hourly wage New Jersey NJ take home","p":45},{"t":"$30 an Hour After Tax in New Jersey","u":"/30-an-hour-after-tax-new-jersey/","c":"hourly","m":"Net $50,153/yr","k":"$30 hour hourly wage New Jersey NJ take home","p":45},{"t":"$35 an Hour After Tax in New Jersey","u":"/35-an-hour-after-tax-new-jersey/","c":"hourly","m":"Net $57,261/yr","k":"$35 hour hourly wage New Jersey NJ take home","p":45},{"t":"$50 an Hour After Tax in New Jersey","u":"/50-an-hour-after-tax-new-jersey/","c":"hourly","m":"Net $77,117/yr","k":"$50 hour hourly wage New Jersey NJ take home","p":45},{"t":"$50,000 Salary After Tax in Massachusetts","u":"/50k-salary-after-tax-massachusetts/","c":"salary","m":"Net $39,845/yr","k":"50k 50000 Massachusetts MA take home paycheck","p":50},{"t":"$75,000 Salary After Tax in Massachusetts","u":"/75k-salary-after-tax-massachusetts/","c":"salary","m":"Net $57,718/yr","k":"75k 75000 Massachusetts MA take home paycheck","p":50},{"t":"$100,000 Salary After Tax in Massachusetts","u":"/100k-salary-after-tax-massachusetts/","c":"salary","m":"Net $73,940/yr","k":"100k 100000 Massachusetts MA take home paycheck","p":75},{"t":"$120,000 Salary After Tax in Massachusetts","u":"/120k-salary-after-tax-massachusetts/","c":"salary","m":"Net $86,918/yr","k":"120k 120000 Massachusetts MA take home paycheck","p":50},{"t":"$150,000 Salary After Tax in Massachusetts","u":"/150k-salary-after-tax-massachusetts/","c":"salary","m":"Net $105,821/yr","k":"150k 150000 Massachusetts MA take home paycheck","p":50},{"t":"$200,000 Salary After Tax in Massachusetts","u":"/200k-salary-after-tax-massachusetts/","c":"salary","m":"Net $138,858/yr","k":"200k 200000 Massachusetts MA take home paycheck","p":50},{"t":"$20 an Hour After Tax in Massachusetts","u":"/20-an-hour-after-tax-massachusetts/","c":"hourly","m":"Net $33,554/yr","k":"$20 hour hourly wage Massachusetts MA take home","p":45},{"t":"$25 an Hour After Tax in Massachusetts","u":"/25-an-hour-after-tax-massachusetts/","c":"hourly","m":"Net $41,343/yr","k":"$25 hour hourly wage Massachusetts MA take home","p":45},{"t":"$30 an Hour After Tax in Massachusetts","u":"/30-an-hour-after-tax-massachusetts/","c":"hourly","m":"Net $49,131/yr","k":"$30 hour hourly wage Massachusetts MA take home","p":45},{"t":"$35 an Hour After Tax in Massachusetts","u":"/35-an-hour-after-tax-massachusetts/","c":"hourly","m":"Net $56,290/yr","k":"$35 hour hourly wage Massachusetts MA take home","p":45},{"t":"$50 an Hour After Tax in Massachusetts","u":"/50-an-hour-after-tax-massachusetts/","c":"hourly","m":"Net $76,536/yr","k":"$50 hour hourly wage Massachusetts MA take home","p":45},{"t":"$50,000 Salary After Tax in Colorado","u":"/50k-salary-after-tax-colorado/","c":"salary","m":"Net $40,638/yr","k":"50k 50000 Colorado CO take home paycheck","p":50},{"t":"$75,000 Salary After Tax in Colorado","u":"/75k-salary-after-tax-colorado/","c":"salary","m":"Net $58,663/yr","k":"75k 75000 Colorado CO take home paycheck","p":50},{"t":"$100,000 Salary After Tax in Colorado","u":"/100k-salary-after-tax-colorado/","c":"salary","m":"Net $75,038/yr","k":"100k 100000 Colorado CO take home paycheck","p":75},{"t":"$120,000 Salary After Tax in Colorado","u":"/120k-salary-after-tax-colorado/","c":"salary","m":"Net $88,138/yr","k":"120k 120000 Colorado CO take home paycheck","p":50},{"t":"$150,000 Salary After Tax in Colorado","u":"/150k-salary-after-tax-colorado/","c":"salary","m":"Net $107,224/yr","k":"150k 150000 Colorado CO take home paycheck","p":50},{"t":"$200,000 Salary After Tax in Colorado","u":"/200k-salary-after-tax-colorado/","c":"salary","m":"Net $140,564/yr","k":"200k 200000 Colorado CO take home paycheck","p":50},{"t":"$20 an Hour After Tax in Colorado","u":"/20-an-hour-after-tax-colorado/","c":"hourly","m":"Net $34,296/yr","k":"$20 hour hourly wage Colorado CO take home","p":45},{"t":"$25 an Hour After Tax in Colorado","u":"/25-an-hour-after-tax-colorado/","c":"hourly","m":"Net $42,148/yr","k":"$25 hour hourly wage Colorado CO take home","p":45},{"t":"$30 an Hour After Tax in Colorado","u":"/30-an-hour-after-tax-colorado/","c":"hourly","m":"Net $50,000/yr","k":"$30 hour hourly wage Colorado CO take home","p":45},{"t":"$35 an Hour After Tax in Colorado","u":"/35-an-hour-after-tax-colorado/","c":"hourly","m":"Net $57,222/yr","k":"$35 hour hourly wage Colorado CO take home","p":45},{"t":"$50 an Hour After Tax in Colorado","u":"/50-an-hour-after-tax-colorado/","c":"hourly","m":"Net $77,658/yr","k":"$50 hour hourly wage Colorado CO take home","p":45},{"t":"$50,000 Salary After Tax in Georgia","u":"/50k-salary-after-tax-georgia/","c":"salary","m":"Net $40,383/yr","k":"50k 50000 Georgia GA take home paycheck","p":50},{"t":"$75,000 Salary After Tax in Georgia","u":"/75k-salary-after-tax-georgia/","c":"salary","m":"Net $58,323/yr","k":"75k 75000 Georgia GA take home paycheck","p":50},{"t":"$100,000 Salary After Tax in Georgia","u":"/100k-salary-after-tax-georgia/","c":"salary","m":"Net $74,613/yr","k":"100k 100000 Georgia GA take home paycheck","p":75},{"t":"$120,000 Salary After Tax in Georgia","u":"/120k-salary-after-tax-georgia/","c":"salary","m":"Net $87,645/yr","k":"120k 120000 Georgia GA take home paycheck","p":50},{"t":"$150,000 Salary After Tax in Georgia","u":"/150k-salary-after-tax-georgia/","c":"salary","m":"Net $106,629/yr","k":"150k 150000 Georgia GA take home paycheck","p":50},{"t":"$200,000 Salary After Tax in Georgia","u":"/200k-salary-after-tax-georgia/","c":"salary","m":"Net $139,691/yr","k":"200k 200000 Georgia GA take home paycheck","p":50},{"t":"$20 an Hour After Tax in Georgia","u":"/20-an-hour-after-tax-georgia/","c":"hourly","m":"Net $34,069/yr","k":"$20 hour hourly wage Georgia GA take home","p":45},{"t":"$25 an Hour After Tax in Georgia","u":"/25-an-hour-after-tax-georgia/","c":"hourly","m":"Net $41,886/yr","k":"$25 hour hourly wage Georgia GA take home","p":45},{"t":"$30 an Hour After Tax in Georgia","u":"/30-an-hour-after-tax-georgia/","c":"hourly","m":"Net $49,703/yr","k":"$30 hour hourly wage Georgia GA take home","p":45},{"t":"$35 an Hour After Tax in Georgia","u":"/35-an-hour-after-tax-georgia/","c":"hourly","m":"Net $56,889/yr","k":"$35 hour hourly wage Georgia GA take home","p":45},{"t":"$50 an Hour After Tax in Georgia","u":"/50-an-hour-after-tax-georgia/","c":"hourly","m":"Net $77,219/yr","k":"$50 hour hourly wage Georgia GA take home","p":45},{"t":"California vs Texas Salary Tax Arbitrage","u":"/california-vs-texas-salary-tax/","c":"arbitrage","m":"Save $10,702/yr","k":"CA TX California Texas move relocate compare tax savings","p":80},{"t":"New York vs Florida Salary Tax Arbitrage","u":"/new-york-vs-florida-salary-tax/","c":"arbitrage","m":"Save $7,653/yr","k":"NY FL New York Florida move relocate compare tax savings","p":80},{"t":"California vs Washington Salary Tax Arbitrage","u":"/california-vs-washington-salary-tax/","c":"arbitrage","m":"Save $9,052/yr","k":"CA WA California Washington move relocate compare tax savings","p":80},{"t":"New Jersey vs Florida Salary Tax Arbitrage","u":"/new-jersey-vs-florida-salary-tax/","c":"arbitrage","m":"Save $7,276/yr","k":"NJ FL New Jersey Florida move relocate compare tax savings","p":80},{"t":"Illinois vs Texas Salary Tax Arbitrage","u":"/illinois-vs-texas-salary-tax/","c":"arbitrage","m":"Save $5,324/yr","k":"IL TX Illinois Texas move relocate compare tax savings","p":80},{"t":"California vs Nevada Salary Tax Arbitrage","u":"/california-vs-nevada-salary-tax/","c":"arbitrage","m":"Save $10,702/yr","k":"CA NV California Nevada move relocate compare tax savings","p":80},{"t":"California vs Florida Salary Tax Arbitrage","u":"/california-vs-florida-salary-tax/","c":"arbitrage","m":"Save $10,702/yr","k":"CA FL California Florida move relocate compare tax savings","p":80},{"t":"New York vs Texas Salary Tax Arbitrage","u":"/new-york-vs-texas-salary-tax/","c":"arbitrage","m":"Save $7,653/yr","k":"NY TX New York Texas move relocate compare tax savings","p":80},{"t":"New York vs New Jersey Salary Tax Arbitrage","u":"/new-york-vs-new-jersey-salary-tax/","c":"arbitrage","m":"Save $377/yr","k":"NY NJ New York New Jersey move relocate compare tax savings","p":80},{"t":"California vs New York Salary Tax Arbitrage","u":"/california-vs-new-york-salary-tax/","c":"arbitrage","m":"Save $3,048/yr","k":"CA NY California New York move relocate compare tax savings","p":80},{"t":"Massachusetts vs New Hampshire Salary Tax Arbitrage","u":"/massachusetts-vs-new-hampshire-salary-tax/","c":"arbitrage","m":"Save $6,884/yr","k":"MA NH Massachusetts New Hampshire move relocate compare tax savings","p":80},{"t":"Massachusetts vs Florida Salary Tax Arbitrage","u":"/massachusetts-vs-florida-salary-tax/","c":"arbitrage","m":"Save $7,400/yr","k":"MA FL Massachusetts Florida move relocate compare tax savings","p":80},{"t":"Oregon vs Washington Salary Tax Arbitrage","u":"/oregon-vs-washington-salary-tax/","c":"arbitrage","m":"Save $7,759/yr","k":"OR WA Oregon Washington move relocate compare tax savings","p":80},{"t":"California vs Arizona Salary Tax Arbitrage","u":"/california-vs-arizona-salary-tax/","c":"arbitrage","m":"Save $5,361/yr","k":"CA AZ California Arizona move relocate compare tax savings","p":80},{"t":"California vs Colorado Salary Tax Arbitrage","u":"/california-vs-colorado-salary-tax/","c":"arbitrage","m":"Save $3,565/yr","k":"CA CO California Colorado move relocate compare tax savings","p":80},{"t":"California vs Utah Salary Tax Arbitrage","u":"/california-vs-utah-salary-tax/","c":"arbitrage","m":"Save $2,878/yr","k":"CA UT California Utah move relocate compare tax savings","p":80},{"t":"Illinois vs Florida Salary Tax Arbitrage","u":"/illinois-vs-florida-salary-tax/","c":"arbitrage","m":"Save $5,324/yr","k":"IL FL Illinois Florida move relocate compare tax savings","p":80},{"t":"Illinois vs Tennessee Salary Tax Arbitrage","u":"/illinois-vs-tennessee-salary-tax/","c":"arbitrage","m":"Save $4,858/yr","k":"IL TN Illinois Tennessee move relocate compare tax savings","p":80},{"t":"New York vs North Carolina Salary Tax Arbitrage","u":"/new-york-vs-north-carolina-salary-tax/","c":"arbitrage","m":"Save $2,254/yr","k":"NY NC New York North Carolina move relocate compare tax savings","p":80},{"t":"New York vs Connecticut Salary Tax Arbitrage","u":"/new-york-vs-connecticut-salary-tax/","c":"arbitrage","m":"Save $1,487/yr","k":"NY CT New York Connecticut move relocate compare tax savings","p":80},{"t":"New York vs Washington Salary Tax Arbitrage","u":"/new-york-vs-washington-salary-tax/","c":"arbitrage","m":"Save $6,003/yr","k":"NY WA New York Washington move relocate compare tax savings","p":80},{"t":"Virginia vs Maryland Salary Tax Arbitrage","u":"/virginia-vs-maryland-salary-tax/","c":"arbitrage","m":"Save $2,489/yr","k":"VA MD Virginia Maryland move relocate compare tax savings","p":80},{"t":"Virginia vs Texas Salary Tax Arbitrage","u":"/virginia-vs-texas-salary-tax/","c":"arbitrage","m":"Save $6,142/yr","k":"VA TX Virginia Texas move relocate compare tax savings","p":80},{"t":"Washington, D.C. vs Virginia Salary Tax Arbitrage","u":"/washington-dc-vs-virginia-salary-tax/","c":"arbitrage","m":"Save $1,331/yr","k":"DC VA Washington, D.C. Virginia move relocate compare tax savings","p":80},{"t":"Pennsylvania vs New Jersey Salary Tax Arbitrage","u":"/pennsylvania-vs-new-jersey-salary-tax/","c":"arbitrage","m":"Save $566/yr","k":"PA NJ Pennsylvania New Jersey move relocate compare tax savings","p":80},{"t":"Pennsylvania vs Florida Salary Tax Arbitrage","u":"/pennsylvania-vs-florida-salary-tax/","c":"arbitrage","m":"Save $4,786/yr","k":"PA FL Pennsylvania Florida move relocate compare tax savings","p":80},{"t":"Minnesota vs Texas Salary Tax Arbitrage","u":"/minnesota-vs-texas-salary-tax/","c":"arbitrage","m":"Save $6,015/yr","k":"MN TX Minnesota Texas move relocate compare tax savings","p":80},{"t":"Colorado vs Texas Salary Tax Arbitrage","u":"/colorado-vs-texas-salary-tax/","c":"arbitrage","m":"Save $5,148/yr","k":"CO TX Colorado Texas move relocate compare tax savings","p":80},{"t":"Georgia vs Florida Salary Tax Arbitrage","u":"/georgia-vs-florida-salary-tax/","c":"arbitrage","m":"Save $4,619/yr","k":"GA FL Georgia Florida move relocate compare tax savings","p":80},{"t":"Texas vs Florida Salary Tax Arbitrage","u":"/texas-vs-florida-salary-tax/","c":"arbitrage","m":"Save $0/yr","k":"TX FL Texas Florida move relocate compare tax savings","p":80},{"t":"YouTube Money & RPM Calculator","u":"/youtube-money-calculator/","c":"creator","m":"$8.98 RPM \u00b7 $4,489/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long ai_tech","p":70},{"t":"YouTube Shorts Money Calculator","u":"/youtube-shorts-money-calculator/","c":"creator","m":"$0.03 RPM \u00b7 $173/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_shorts entertainment","p":70},{"t":"TikTok Creator Rewards Calculator","u":"/tiktok-money-calculator/","c":"creator","m":"$0.81 RPM \u00b7 $1,615/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings tiktok_rewards lifestyle","p":70},{"t":"Instagram Reels Earnings Calculator","u":"/instagram-reels-earnings-calculator/","c":"creator","m":"$0.36 RPM \u00b7 $542/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings instagram_reels lifestyle","p":70},{"t":"Twitch Streamer Earnings Calculator","u":"/twitch-earnings-calculator/","c":"creator","m":"$1.90 RPM \u00b7 $762/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings twitch_live gaming","p":70},{"t":"Website CPM & Display Ad Revenue Calculator","u":"/website-cpm-ad-revenue-calculator/","c":"creator","m":"$7.14 RPM \u00b7 $3,570/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings web_display ai_tech","p":70},{"t":"How Much Does 100K Views on YouTube Pay?","u":"/youtube-100k-views-earnings/","c":"creator","m":"$4.27 RPM \u00b7 $427/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long lifestyle","p":70},{"t":"How Much Does 1 Million Views on YouTube Pay?","u":"/youtube-1-million-views-earnings/","c":"creator","m":"$8.98 RPM \u00b7 $8,978/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long ai_tech","p":70},{"t":"How Much Does 10 Million Views on YouTube Pay?","u":"/youtube-10-million-views-earnings/","c":"creator","m":"$2.23 RPM \u00b7 $22,275/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long entertainment","p":70},{"t":"YouTube Shorts 1 Million Views Earnings Calculator","u":"/youtube-shorts-1-million-views-earnings/","c":"creator","m":"$0.03 RPM \u00b7 $35/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_shorts entertainment","p":70},{"t":"TikTok 1 Million Views Earnings Calculator","u":"/tiktok-1-million-views-earnings/","c":"creator","m":"$0.81 RPM \u00b7 $808/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings tiktok_rewards lifestyle","p":70},{"t":"TikTok 10 Million Views Earnings Calculator","u":"/tiktok-10-million-views-earnings/","c":"creator","m":"$0.42 RPM \u00b7 $4,208/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings tiktok_rewards entertainment","p":70},{"t":"Instagram Reels 1 Million Views Earnings","u":"/instagram-reels-1-million-views-earnings/","c":"creator","m":"$0.36 RPM \u00b7 $361/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings instagram_reels lifestyle","p":70},{"t":"Website 1 Million Pageviews Ad Revenue Calculator","u":"/website-1-million-pageviews-ad-revenue/","c":"creator","m":"$9.52 RPM \u00b7 $9,520/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings web_display finance","p":70},{"t":"Finance & Investing YouTube RPM Calculator","u":"/finance-youtube-rpm-calculator/","c":"creator","m":"$13.86 RPM \u00b7 $4,158/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long finance","p":70},{"t":"AI & Tech YouTube RPM Calculator","u":"/ai-tech-youtube-rpm-calculator/","c":"creator","m":"$9.45 RPM \u00b7 $3,780/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long ai_tech","p":70},{"t":"Business & B2B SaaS YouTube RPM Calculator","u":"/business-b2b-youtube-rpm-calculator/","c":"creator","m":"$11.10 RPM \u00b7 $2,776/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long business","p":70},{"t":"Real Estate & Legal YouTube RPM Calculator","u":"/real-estate-youtube-rpm-calculator/","c":"creator","m":"$12.62 RPM \u00b7 $2,524/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long real_estate","p":70},{"t":"Gaming & Esports YouTube RPM Calculator","u":"/gaming-youtube-rpm-calculator/","c":"creator","m":"$2.60 RPM \u00b7 $2,601/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long gaming","p":70},{"t":"Education & Tutorial YouTube RPM Calculator","u":"/education-youtube-rpm-calculator/","c":"creator","m":"$5.77 RPM \u00b7 $2,886/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long education","p":70},{"t":"Lifestyle & Vlog YouTube RPM Calculator","u":"/lifestyle-vlog-youtube-rpm-calculator/","c":"creator","m":"$4.27 RPM \u00b7 $2,137/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long lifestyle","p":70},{"t":"Finance Blog & Calculator CPM Revenue Studio","u":"/finance-blog-cpm-calculator/","c":"creator","m":"$10.47 RPM \u00b7 $3,142/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings web_display finance","p":70},{"t":"Tech & Online Tools Website CPM Calculator","u":"/tech-tools-website-cpm-calculator/","c":"creator","m":"$6.78 RPM \u00b7 $3,391/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings web_display ai_tech","p":70},{"t":"Finance TikTok Creator Rewards RPM Calculator","u":"/tiktok-finance-creator-rewards-calculator/","c":"creator","m":"$2.62 RPM \u00b7 $2,618/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings tiktok_rewards finance","p":70},{"t":"US & Tier-1 Audience YouTube RPM Calculator","u":"/us-tier1-youtube-rpm-calculator/","c":"creator","m":"$11.34 RPM \u00b7 $5,670/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long ai_tech","p":70},{"t":"Global Audience YouTube RPM Calculator","u":"/global-audience-youtube-rpm-calculator/","c":"creator","m":"$2.73 RPM \u00b7 $2,734/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long education","p":70},{"t":"Views Needed for $100K/Year on YouTube","u":"/100k-year-youtube-views-calculator/","c":"creator","m":"$9.45 RPM \u00b7 $8,505/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long ai_tech","p":70},{"t":"YouTube & Creator After-Tax Income Calculator","u":"/creator-tax-take-home-calculator/","c":"creator","m":"$13.23 RPM \u00b7 $7,938/mo","k":"creator youtube tiktok reels twitch cpm rpm views money earnings youtube_long finance","p":70},{"t":"$50,000 Salary After Tax by State (All 50 States)","u":"/50k-salary-after-tax/","c":"salary","m":"51-State Ranking","k":"50k 50000 all states compare best lowest tax","p":78},{"t":"$75,000 Salary After Tax by State (All 50 States)","u":"/75k-salary-after-tax/","c":"salary","m":"51-State Ranking","k":"75k 75000 all states compare best lowest tax","p":78},{"t":"$100,000 Salary After Tax by State (All 50 States)","u":"/100k-salary-after-tax/","c":"salary","m":"51-State Ranking","k":"100k 100000 all states compare best lowest tax","p":78},{"t":"$150,000 Salary After Tax by State (All 50 States)","u":"/150k-salary-after-tax/","c":"salary","m":"51-State Ranking","k":"150k 150000 all states compare best lowest tax","p":78},{"t":"$200,000 Salary After Tax by State (All 50 States)","u":"/200k-salary-after-tax/","c":"salary","m":"51-State Ranking","k":"200k 200000 all states compare best lowest tax","p":78}];

  // ── Core 2026 Tax Calculation Engine (Exact Parity with Python SSR) ──────
  function progressiveTax(taxable, brackets) {
    if (taxable <= 0 || !brackets || !brackets.length) return { tax: 0, marginal: brackets && brackets.length ? brackets[0][1] : 0, breakdown: [] };
    let tax = 0;
    let prev = 0;
    let marginal = brackets[0][1];
    const breakdown = [];
    for (let i = 0; i < brackets.length; i++) {
      const cap = brackets[i][0]; // null means Infinity
      const rate = brackets[i][1];
      const upper = cap === null ? Infinity : cap;
      if (taxable > prev) {
        const slice = Math.min(taxable, upper) - prev;
        const sliceTax = slice * rate;
        tax += sliceTax;
        marginal = rate;
        breakdown.push({ rate, from: prev, to: cap, slice, tax: sliceTax });
      }
      prev = upper;
      if (taxable <= upper) break;
    }
    return { tax, marginal, breakdown };
  }

  function roundHalfUp(v) {
    return Math.floor(v + 0.5);
  }

  function calcSdi(stateCode, sdiWages) {
    const wages = Math.max(0, Number(sdiWages) || 0);
    const cfg = (TAX_DATA.sdi && TAX_DATA.sdi[stateCode]) || null;
    if (!cfg || wages <= 0) return { tax: 0, label: cfg ? cfg.label : '' };
    const ssCap = Number(TAX_DATA.fica.ssWageBase);
    let total = 0;
    for (let i = 0; i < cfg.items.length; i++) {
      const item = cfg.items[i];
      let w = wages;
      if (item.wageCap === 'ss') w = Math.min(w, ssCap);
      else if (item.wageCap !== null && item.wageCap !== undefined) w = Math.min(w, Number(item.wageCap));
      let t = w * Number(item.rate);
      if (item.taxCap !== null && item.taxCap !== undefined) t = Math.min(t, Number(item.taxCap));
      total += t;
    }
    return { tax: total, label: cfg.label };
  }

  function calcLocalTax(stateCode, localId, filing, stateTax, stateTaxable, stateTaxablePreFedSub, fedAgiTotal, ficaWages) {
    const cfg = (TAX_DATA.localTaxes && TAX_DATA.localTaxes[stateCode]) || null;
    if (!cfg) return { tax: 0, id: 'none', name: '' };
    const opts = cfg.options || [];
    const targetId = localId || cfg.default;
    const opt = opts.find(function (o) { return o.id === targetId; })
      || opts.find(function (o) { return o.id === cfg.default; })
      || opts[0];
    if (!opt || opt.type === 'none') return { tax: 0, id: opt ? opt.id : 'none', name: opt ? opt.short : '' };
    if (opt.type === 'pct_of_state') {
      return { tax: Math.max(0, stateTax * Number(opt.rate)), id: opt.id, name: opt.short };
    }
    const baseKind = opt.base || 'state_taxable';
    let base = stateTaxable;
    if (baseKind === 'fica_wages') base = ficaWages;
    else if (baseKind === 'fed_agi') base = fedAgiTotal;
    else if (baseKind === 'state_taxable_pre_fedsub') base = stateTaxablePreFedSub;

    if (opt.exempt) {
      const ex = opt.exempt[filing] !== undefined ? opt.exempt[filing] : (opt.exempt.single || 0);
      base = Math.max(0, base - Number(ex));
    }

    let ltax = 0;
    if (opt.type === 'flat') {
      ltax = Math.max(0, base) * Number(opt.rate);
    } else if (opt.type === 'threshold_flat') {
      const thMap = opt.threshold || {};
      const thresh = Number(thMap[filing] !== undefined ? thMap[filing] : (thMap.single || 125000));
      ltax = Math.max(0, base - thresh) * Number(opt.rate);
    } else if (opt.type === 'progressive') {
      const bMap = opt.brackets || {};
      const brackets = bMap[filing] || bMap.single;
      ltax = progressiveTax(Math.max(0, base), brackets).tax;
    }
    return { tax: ltax, id: opt.id, name: opt.short };
  }

  function calculateSalary(params) {
    const baseGross = Math.max(0, Number(params.gross) || 0);
    const bonus = Math.max(0, Number(params.bonus) || 0);
    const gross = baseGross + bonus;
    const stateCode = (params.state && TAX_DATA.states && TAX_DATA.states[params.state]) ? params.state : 'CA';
    const filing = (params.filing && TAX_DATA.federal.standardDeduction[params.filing] !== undefined) ? params.filing : 'single';
    const k401Pct = Math.min(100, Math.max(0, Number(params.k401Pct) || 0));
    const pretaxHealth = Math.min(gross, Math.max(0, Number(params.pretaxHealth) || 0));
    const hoursPerWeek = Math.max(1, Math.min(100, Number(params.hoursPerWeek) || 40));
    const age50Plus = Boolean(params.age50Plus);

    const irs401kCap = Number(age50Plus ? (TAX_DATA.federal.k401CatchupCap || 31000) : (TAX_DATA.federal.k401Cap || 23500));
    const raw401k = baseGross * (k401Pct / 100);
    const k401 = Math.min(raw401k, irs401kCap, Math.max(0, baseGross - Math.min(baseGross, pretaxHealth)));
    const k401Capped = raw401k > irs401kCap + 1e-9;
    const totalPretax = k401 + pretaxHealth;

    // Federal Income Tax: regular base progressive + supplemental bonus/RSU flat withholding
    const fedAgiBase = Math.max(0, baseGross - totalPretax);
    const fedAgiTotal = Math.max(0, gross - totalPretax);
    const fedStdDed = TAX_DATA.federal.standardDeduction[filing];
    const fedTaxable = Math.max(0, fedAgiBase - fedStdDed);
    const fedRes = progressiveTax(fedTaxable, TAX_DATA.federal.brackets[filing]);
    const fedRegTax = fedRes.tax;
    const bonusThresh = Number(TAX_DATA.federal.bonusHighThreshold || 1000000);
    const fedBonusTax = Math.min(bonus, bonusThresh) * Number(TAX_DATA.federal.bonusRateLow || 0.22)
      + Math.max(0, bonus - bonusThresh) * Number(TAX_DATA.federal.bonusRateHigh || 0.37);
    const fedTax = fedRegTax + fedBonusTax;

    // FICA on combined wages (Section 125 Health/HSA reduces FICA; 401k does not)
    const ficaWages = Math.max(0, gross - pretaxHealth);
    const ssCap = TAX_DATA.fica.ssWageBase;
    const ssTax = Math.min(ficaWages, ssCap) * TAX_DATA.fica.ssRate;
    const medBase = ficaWages * TAX_DATA.fica.medicareRate;
    const addMedThresh = TAX_DATA.fica.addMedicareThreshold[filing];
    const medAdd = Math.max(0, ficaWages - addMedThresh) * TAX_DATA.fica.addMedicareRate;
    const ficaTax = ssTax + medBase + medAdd;

    // State Income Tax on combined wages
    const st = TAX_DATA.states[stateCode];
    let stateTax = 0;
    let stateMarginal = 0;
    let stateTaxable = 0;
    let stateTaxablePreFedSub = 0;
    if (st.type !== 'none') {
      const stateBaseIncome = st.taxes401k ? Math.max(0, gross - pretaxHealth) : fedAgiTotal;
      const sdMap = st.stdDed || {};
      const stDed = Number(sdMap[filing] !== undefined ? sdMap[filing] : (filing === 'mfs' ? (sdMap.single || 0) : 0));
      stateTaxablePreFedSub = Math.max(0, stateBaseIncome - stDed);
      stateTaxable = stateTaxablePreFedSub;
      if (st.fedSubCap) {
        stateTaxable = Math.max(0, stateTaxable - Math.min(fedTax, st.fedSubCap));
      }
      if (st.type === 'flat') {
        stateTax = stateTaxable * st.rate;
        stateMarginal = stateTaxable > 0 ? st.rate : 0;
        if (st.surtaxThreshold && stateTaxable > st.surtaxThreshold) {
          stateTax += (stateTaxable - st.surtaxThreshold) * st.surtaxRate;
          stateMarginal = st.rate + st.surtaxRate;
        }
      } else if (st.type === 'progressive') {
        const mult = filing === 'married' ? (st.marriedMult || 2) : (filing === 'hoh' ? (st.hohMult || 1.4) : 1);
        const adjBrackets = st.brackets.map(function (b) {
          return [b[0] === null ? null : roundHalfUp(b[0] * mult), b[1]];
        });
        const stRes = progressiveTax(stateTaxable, adjBrackets);
        stateTax = stRes.tax;
        stateMarginal = stateTaxable > 0 ? stRes.marginal : 0;
        if (st.surtaxThreshold && stateTaxable > st.surtaxThreshold) {
          stateTax += (stateTaxable - st.surtaxThreshold) * st.surtaxRate;
          stateMarginal = Math.max(stateMarginal, stateMarginal + st.surtaxRate);
        }
      }
    }

    // Major Local / City Tax + Mandatory State SDI / Paid Leave
    const loc = calcLocalTax(stateCode, params.localId, filing, stateTax, stateTaxable, stateTaxablePreFedSub, fedAgiTotal, ficaWages);
    const sdi = calcSdi(stateCode, gross);

    const totalTax = fedTax + stateTax + loc.tax + ficaTax + sdi.tax;
    const netAnnual = Math.max(0, gross - totalPretax - totalTax);
    const totalHours = hoursPerWeek * 52;

    return {
      gross,
      baseGross,
      bonus,
      stateCode,
      stateName: st.name,
      stateType: st.type,
      stateSummary: st.summary,
      filing,
      age50Plus,
      irs401kCap,
      k401,
      k401Capped,
      pretaxHealth,
      totalPretax,
      fedTaxable,
      fedRegTax,
      fedBonusTax,
      fedTax,
      fedMarginal: fedTaxable > 0 ? fedRes.marginal : 0,
      fedBreakdown: fedRes.breakdown,
      stateTax,
      stateMarginal,
      localId: loc.id,
      localName: loc.name,
      localTax: loc.tax,
      sdiTax: sdi.tax,
      sdiLabel: sdi.label,
      ssTax,
      medTax: medBase + medAdd,
      ficaTax,
      totalTax,
      netAnnual,
      netMonthly: netAnnual / 12,
      netBiweekly: netAnnual / 26,
      netWeekly: netAnnual / 52,
      netHourly: totalHours > 0 ? netAnnual / totalHours : 0,
      grossHourly: totalHours > 0 ? gross / totalHours : 0,
      effTotalRate: gross > 0 ? totalTax / gross : 0,
      effFedRate: gross > 0 ? fedTax / gross : 0,
      effStateRate: gross > 0 ? stateTax / gross : 0,
      effLocalRate: gross > 0 ? loc.tax / gross : 0,
      effSdiRate: gross > 0 ? sdi.tax / gross : 0,
      effFicaRate: gross > 0 ? ficaTax / gross : 0,
      keptPct: gross > 0 ? netAnnual / gross : 0
    };
  }

  function calculateArbitrage(params) {
    const resA = calculateSalary(Object.assign({}, params, { state: params.stateA, localId: params.localA }));
    const resB = calculateSalary(Object.assign({}, params, { state: params.stateB, localId: params.localB }));
    const annualDelta = resB.netAnnual - resA.netAnnual; // positive => State B pays more net
    const absDelta = Math.abs(annualDelta);
    const r = 0.07;
    const compoundFactor = function (years) { return (Math.pow(1 + r, years) - 1) / r; };
    const curve = [];
    for (let yr = 1; yr <= 10; yr++) {
      curve.push({
        year: yr,
        cumulativeRaw: absDelta * yr,
        compounded: absDelta * compoundFactor(yr)
      });
    }
    return {
      a: resA,
      b: resB,
      annualDelta,
      monthlyDelta: annualDelta / 12,
      winner: annualDelta > 0.5 ? resB : (annualDelta < -0.5 ? resA : null),
      loser: annualDelta > 0.5 ? resA : (annualDelta < -0.5 ? resB : null),
      absAnnualDelta: absDelta,
      tenYearCompounded: absDelta * compoundFactor(10),
      twentyYearCompounded: absDelta * compoundFactor(20),
      curve
    };
  }

  function calculateCreator(params) {
    const platKey = (params.platform && CREATOR_DATA.platforms[params.platform]) ? params.platform : 'youtube_long';
    const nicheKey = (params.niche && CREATOR_DATA.niches[params.niche]) ? params.niche : 'ai_tech';
    const plat = CREATOR_DATA.platforms[platKey];
    const niche = CREATOR_DATA.niches[nicheKey];
    const monthlyViews = Math.max(0, Number(params.monthlyViews) || 0);
    const tier1Pct = Math.min(100, Math.max(0, Number(params.tier1Pct) || 0));
    const growthPct = Math.min(50, Math.max(-20, Number(params.growthPct) || 0));
    const customRpm = (params.customRpm !== '' && params.customRpm !== null && params.customRpm !== undefined && !isNaN(Number(params.customRpm)) && Number(params.customRpm) > 0)
      ? Number(params.customRpm) : null;

    // Geo multiplier: 75% Tier-1 = 1.00x baseline; 100% Tier-1 = 1.25x; 0% Tier-1 = 0.25x
    const geoMult = 0.25 + (tier1Pct / 100);
    const modelRpm = plat.baseRpm * niche.mult * geoMult;
    const effectiveRpm = customRpm !== null ? customRpm : modelRpm;
    const monthlyRev = (monthlyViews / 1000) * effectiveRpm;
    const annualRunRate = monthlyRev * 12;

    // 12-Month Projection Curve with monthly compound growth
    const g = growthPct / 100;
    const months = [];
    let cumBase = 0;
    for (let m = 1; m <= 12; m++) {
      const mViews = monthlyViews * Math.pow(1 + g, m - 1);
      const revBase = (mViews / 1000) * effectiveRpm;
      cumBase += revBase;
      months.push({
        month: m,
        views: mViews,
        base: revBase,
        low: revBase * 0.72,
        high: revBase * 1.32,
        cumulative: cumBase
      });
    }

    // Benchmark across all platforms for same views/niche/geo
    const benchmarks = Object.keys(CREATOR_DATA.platforms).map(function (k) {
      const p = CREATOR_DATA.platforms[k];
      const rpm = p.baseRpm * niche.mult * geoMult;
      return {
        key: k,
        name: p.shortName,
        rpm,
        monthly: (monthlyViews / 1000) * rpm
      };
    });

    return {
      platKey,
      platName: plat.name,
      nicheKey,
      nicheName: niche.name,
      nicheMult: niche.mult,
      geoMult,
      tier1Pct,
      monthlyViews,
      growthPct,
      modelRpm,
      effectiveRpm,
      monthlyRev,
      annualRunRate,
      per100k: effectiveRpm * 100,
      per1m: effectiveRpm * 1000,
      projected12MoTotal: cumBase,
      months,
      benchmarks
    };
  }

  // Export for Node automated verification tests
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      TAX_DATA,
      CREATOR_DATA,
      progressiveTax,
      calculateSalary,
      calculateArbitrage,
      calculateCreator
    };
  }

  if (typeof window !== 'undefined') {
    window.QingJiaoCalcEngine = {
      TAX_DATA,
      CREATOR_DATA,
      calculateSalary,
      calculateArbitrage,
      calculateCreator
    };
  }

  if (typeof document === 'undefined') return;

  // ── Formatting & Smooth RAF Number Ticker ────────────────────────────────
  const fmtUSD0 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const fmtUSD2 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmtInt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

  function money(n, decimals) {
    if (!isFinite(n)) return '$0';
    return decimals === 2 ? fmtUSD2.format(n) : fmtUSD0.format(Math.round(n));
  }
  function pct(r, digits) {
    if (!isFinite(r)) return '0.0%';
    return (r * 100).toFixed(digits === undefined ? 1 : digits) + '%';
  }
  function compactMoney(n) {
    const sign = n < 0 ? '-' : '';
    const a = Math.abs(n);
    if (a >= 1e6) return sign + '$' + (a / 1e6).toFixed(2) + 'M';
    if (a >= 1e4) return sign + '$' + (a / 1e3).toFixed(1) + 'k';
    return sign + fmtUSD0.format(Math.round(a));
  }
  function compactInt(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 1 : 2).replace(/\.00$/, '') + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(n >= 1e5 ? 0 : 1).replace(/\.0$/, '') + 'K';
    return fmtInt.format(Math.round(n));
  }

  const tickerStore = new WeakMap();
  function animateNumber(el, targetVal, formatter, duration) {
    if (!el) return;
    const prev = tickerStore.get(el);
    if (prev && prev.raf) cancelAnimationFrame(prev.raf);
    const startVal = prev ? prev.current : targetVal;
    if (Math.abs(targetVal - startVal) < 0.01 || !window.requestAnimationFrame) {
      el.textContent = formatter(targetVal);
      tickerStore.set(el, { current: targetVal, raf: 0 });
      return;
    }
    const dur = duration || 210;
    const t0 = performance.now();
    const state = { current: startVal, raf: 0 };
    tickerStore.set(el, state);
    function step(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = startVal + (targetVal - startVal) * eased;
      state.current = cur;
      el.textContent = formatter(cur);
      if (p < 1) {
        state.raf = requestAnimationFrame(step);
      } else {
        state.current = targetVal;
        el.textContent = formatter(targetVal);
        state.raf = 0;
      }
    }
    state.raf = requestAnimationFrame(step);
  }

  function paintSlider(input) {
    if (!input) return;
    const min = Number(input.min) || 0;
    const max = Number(input.max) || 100;
    const val = Math.min(max, Math.max(min, Number(input.value) || 0));
    const ratio = max > min ? ((val - min) / (max - min)) * 100 : 0;
    input.style.setProperty('--pct', ratio.toFixed(2) + '%');
  }

  // Logarithmic slider mapping for Creator Monthly Views (10,000 -> 20,000,000)
  const VIEWS_MIN = 10000;
  const VIEWS_MAX = 20000000;
  function viewsToSlider(v) {
    const clamped = Math.min(VIEWS_MAX, Math.max(VIEWS_MIN, v));
    return Math.round(((Math.log(clamped) - Math.log(VIEWS_MIN)) / (Math.log(VIEWS_MAX) - Math.log(VIEWS_MIN))) * 1000);
  }
  function sliderToViews(pos) {
    const t = Math.min(1, Math.max(0, Number(pos) / 1000));
    const raw = Math.exp(Math.log(VIEWS_MIN) + t * (Math.log(VIEWS_MAX) - Math.log(VIEWS_MIN)));
    if (raw < 100000) return Math.round(raw / 1000) * 1000;
    if (raw < 1000000) return Math.round(raw / 10000) * 10000;
    return Math.round(raw / 50000) * 50000;
  }

  // ── Theme Toggle ─────────────────────────────────────────────────────────
  function initTheme() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    function syncIcon() {
      const dark = document.documentElement.dataset.theme === 'dark';
      btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      btn.innerHTML = dark
        ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    }
    syncIcon();
    btn.addEventListener('click', function () {
      const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('qj_theme', next); } catch (e) {}
      syncIcon();
    });
  }

  // ── ⌘K Instant Calculator Jump Palette ───────────────────────────────────
  function initCommandPalette() {
    const backdrop = document.getElementById('cmd-backdrop');
    const input = document.getElementById('cmd-input');
    const list = document.getElementById('cmd-list');
    const trigger = document.getElementById('cmd-trigger');
    if (!backdrop || !input || !list) return;

    let selectedIdx = 0;
    let currentMatches = [];

    function scoreItem(item, query) {
      if (!query) return item.p || 1;
      const q = query.toLowerCase().trim();
      const hay = (item.t + ' ' + item.k + ' ' + item.c).toLowerCase();
      if (hay.indexOf(q) === 0) return 1000;
      if (hay.indexOf(q) !== -1) return 500 - hay.indexOf(q);
      const tokens = q.split(/\s+/).filter(Boolean);
      let hits = 0;
      for (let i = 0; i < tokens.length; i++) {
        if (hay.indexOf(tokens[i]) !== -1) hits++;
      }
      if (hits === tokens.length && tokens.length > 0) return 300 + hits * 10;
      // Subsequence match
      let qi = 0;
      for (let hi = 0; hi < hay.length && qi < q.length; hi++) {
        if (hay[hi] === q[qi]) qi++;
      }
      return qi === q.length ? 80 : 0;
    }

    function renderList(query) {
      const scored = [];
      for (let i = 0; i < SEARCH_INDEX.length; i++) {
        const s = scoreItem(SEARCH_INDEX[i], query);
        if (s > 0) scored.push({ item: SEARCH_INDEX[i], score: s });
      }
      scored.sort(function (a, b) { return b.score - a.score; });
      currentMatches = scored.slice(0, 28).map(function (x) { return x.item; });
      selectedIdx = 0;

      if (!currentMatches.length) {
        list.innerHTML = '<div style="padding:24px;text-align:center;color:var(--ink-muted);font-size:13.5px;">No matching calculator found. Try "Texas", "100k California", "CA vs TX", or "YouTube RPM".</div>';
        return;
      }

      list.innerHTML = currentMatches.map(function (it, idx) {
        return '<a class="cmd-item' + (idx === 0 ? ' selected' : '') + '" href="' + it.u + '" data-idx="' + idx + '">'
          + '<span class="cmd-item-left"><span class="cmd-cat ' + it.c + '">' + it.c + '</span><span class="cmd-item-title">' + it.t + '</span></span>'
          + '<span class="cmd-item-meta">' + it.m + '</span>'
          + '</a>';
      }).join('');
    }

    function updateSelection(next) {
      if (!currentMatches.length) return;
      selectedIdx = (next + currentMatches.length) % currentMatches.length;
      const items = list.querySelectorAll('.cmd-item');
      items.forEach(function (el, i) {
        el.classList.toggle('selected', i === selectedIdx);
        if (i === selectedIdx) el.scrollIntoView({ block: 'nearest' });
      });
    }

    function openPalette() {
      backdrop.classList.add('open');
      input.value = '';
      renderList('');
      setTimeout(function () { input.focus(); }, 10);
    }
    function closePalette() {
      backdrop.classList.remove('open');
    }

    if (trigger) trigger.addEventListener('click', openPalette);
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closePalette();
    });
    input.addEventListener('input', function () { renderList(input.value); });
    list.addEventListener('mousemove', function (e) {
      const a = e.target.closest('.cmd-item');
      if (a) {
        const idx = Number(a.dataset.idx);
        if (!isNaN(idx) && idx !== selectedIdx) updateSelection(idx);
      }
    });

    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (backdrop.classList.contains('open')) closePalette();
        else openPalette();
        return;
      }
      if (!backdrop.classList.contains('open')) return;
      if (e.key === 'Escape') { e.preventDefault(); closePalette(); }
      else if (e.key === 'ArrowDown') { e.preventDefault(); updateSelection(selectedIdx + 1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); updateSelection(selectedIdx - 1); }
      else if (e.key === 'Enter' && currentMatches[selectedIdx]) {
        e.preventDefault();
        window.location.href = currentMatches[selectedIdx].u;
      }
    });
  }

  // ── SVG Waterfall & Hover Focus Isolation Renderer ───────────────────────
  const SEG_META = [
    { key: 'net', label: 'Net Take-Home', color: 'var(--c-net)', dot: 'dot-net' },
    { key: 'fed', label: 'Federal Tax', color: 'var(--c-fed)', dot: 'dot-fed' },
    { key: 'state', label: 'State Tax', color: 'var(--c-state)', dot: 'dot-state' },
    { key: 'local', label: 'Local / City Tax', color: 'var(--c-local)', dot: 'dot-local' },
    { key: 'sdi', label: 'State SDI / Leave', color: 'var(--c-sdi)', dot: 'dot-sdi' },
    { key: 'fica', label: 'FICA (SS + Med)', color: 'var(--c-fica)', dot: 'dot-fica' },
    { key: 'pretax', label: '401(k) & Pre-Tax', color: 'var(--c-pretax)', dot: 'dot-pretax' }
  ];

  function renderWaterfallSVG(svgEl, res) {
    if (!svgEl) return;
    const total = Math.max(1, res.gross);
    const vals = {
      net: res.netAnnual,
      fed: res.fedTax,
      state: res.stateTax,
      local: res.localTax || 0,
      sdi: res.sdiTax || 0,
      fica: res.ficaTax,
      pretax: res.totalPretax
    };
    const activeSegs = SEG_META.filter(function (s) { return vals[s.key] > 0.5; });
    const gap = 4;
    const totalGap = Math.max(0, activeSegs.length - 1) * gap;
    const usableW = 1000 - totalGap;
    let x = 0;

    // Ensure rects exist or update in place for smooth SVG transitions
    SEG_META.forEach(function (s) {
      let rect = svgEl.querySelector('rect[data-seg="' + s.key + '"]');
      if (!rect) {
        rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('data-seg', s.key);
        rect.setAttribute('class', 'wf-seg');
        rect.setAttribute('y', '0');
        rect.setAttribute('height', '26');
        rect.setAttribute('rx', '4');
        rect.setAttribute('fill', s.color);
        rect.setAttribute('tabindex', '0');
        svgEl.appendChild(rect);
      }
      const val = vals[s.key];
      if (val > 0.5) {
        const w = Math.max(3, (val / total) * usableW);
        rect.setAttribute('x', x.toFixed(2));
        rect.setAttribute('width', w.toFixed(2));
        rect.style.display = '';
        x += w + gap;
      } else {
        rect.setAttribute('x', x.toFixed(2));
        rect.setAttribute('width', '0');
        rect.style.display = 'none';
      }
    });
  }

  // ── SVG Smooth Line / Area Chart Builder (Arbitrage 10Y & Creator 12M) ───
  function buildSmoothPath(pts) {
    if (!pts.length) return '';
    if (pts.length === 1) return 'M' + pts[0].x + ',' + pts[0].y;
    let d = 'M' + pts[0].x.toFixed(1) + ',' + pts[0].y.toFixed(1);
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ' C' + cx.toFixed(1) + ',' + p0.y.toFixed(1) + ' ' + cx.toFixed(1) + ',' + p1.y.toFixed(1) + ' ' + p1.x.toFixed(1) + ',' + p1.y.toFixed(1);
    }
    return d;
  }

  function renderArbitrageChart(svgEl, readoutEl, arb) {
    if (!svgEl) return;
    const W = 680, H = 200;
    const padL = 58, padR = 18, padT = 16, padB = 28;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const maxVal = Math.max(1000, arb.tenYearCompounded * 1.12);

    const ptsComp = arb.curve.map(function (c, i) {
      return {
        x: padL + (i / 9) * innerW,
        y: padT + innerH - (c.compounded / maxVal) * innerH,
        data: c
      };
    });
    const ptsRaw = arb.curve.map(function (c, i) {
      return {
        x: padL + (i / 9) * innerW,
        y: padT + innerH - (c.cumulativeRaw / maxVal) * innerH,
        data: c
      };
    });

    const lineComp = buildSmoothPath(ptsComp);
    const areaComp = lineComp + ' L' + ptsComp[9].x.toFixed(1) + ',' + (padT + innerH) + ' L' + ptsComp[0].x.toFixed(1) + ',' + (padT + innerH) + ' Z';
    const lineRaw = buildSmoothPath(ptsRaw);

    let gridHtml = '';
    for (let g = 0; g <= 3; g++) {
      const gy = padT + (g / 3) * innerH;
      const gv = maxVal * (1 - g / 3);
      gridHtml += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) + '" stroke="var(--border)" stroke-dasharray="3 4"/>';
      gridHtml += '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" fill="var(--ink-muted)" font-size="10.5" font-family="var(--font-mono)">' + compactMoney(gv) + '</text>';
    }
    let xLabels = '';
    ptsComp.forEach(function (pt) {
      xLabels += '<text x="' + pt.x.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="var(--font-mono)">Y' + pt.data.year + '</text>';
    });

    const hitW = innerW / 10;
    let hits = '';
    ptsComp.forEach(function (pt, idx) {
      hits += '<rect class="arb-hit" data-idx="' + idx + '" x="' + (pt.x - hitW / 2).toFixed(1) + '" y="' + padT + '" width="' + hitW.toFixed(1) + '" height="' + innerH + '" fill="transparent" style="cursor:crosshair"/>';
    });

    const last = ptsComp[9];
    svgEl.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svgEl.innerHTML = ''
      + '<defs><linearGradient id="arbGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--c-net)" stop-opacity="0.22"/><stop offset="100%" stop-color="var(--c-net)" stop-opacity="0.01"/></linearGradient></defs>'
      + gridHtml + xLabels
      + '<path d="' + areaComp + '" fill="url(#arbGrad)"/>'
      + '<path d="' + lineRaw + '" fill="none" stroke="var(--ink-subtle)" stroke-width="1.6" stroke-dasharray="4 4"/>'
      + '<path d="' + lineComp + '" fill="none" stroke="var(--c-net)" stroke-width="2.5" stroke-linecap="round"/>'
      + '<line id="arb-cross" x1="' + last.x.toFixed(1) + '" y1="' + padT + '" x2="' + last.x.toFixed(1) + '" y2="' + (padT + innerH) + '" stroke="var(--c-net)" stroke-width="1" stroke-dasharray="2 3" opacity="0.7"/>'
      + '<circle id="arb-dot" cx="' + last.x.toFixed(1) + '" cy="' + last.y.toFixed(1) + '" r="4.8" fill="var(--surface)" stroke="var(--c-net)" stroke-width="2.5"/>'
      + hits;

    function updateFocus(idx) {
      const pt = ptsComp[idx];
      if (!pt) return;
      const cross = svgEl.querySelector('#arb-cross');
      const dot = svgEl.querySelector('#arb-dot');
      if (cross) { cross.setAttribute('x1', pt.x.toFixed(1)); cross.setAttribute('x2', pt.x.toFixed(1)); }
      if (dot) { dot.setAttribute('cx', pt.x.toFixed(1)); dot.setAttribute('cy', pt.y.toFixed(1)); }
      if (readoutEl) {
        readoutEl.textContent = 'Year ' + pt.data.year + ' · Tax Saved: ' + money(pt.data.cumulativeRaw) + ' · Invested @ 7%: ' + money(pt.data.compounded);
      }
    }
    updateFocus(9);
    svgEl.querySelectorAll('.arb-hit').forEach(function (r) {
      r.addEventListener('mouseenter', function () { updateFocus(Number(r.dataset.idx)); });
      r.addEventListener('click', function () { updateFocus(Number(r.dataset.idx)); });
    });
  }

  function renderCreatorChart(svgEl, readoutEl, cr) {
    if (!svgEl) return;
    const W = 680, H = 215;
    const padL = 58, padR = 18, padT = 16, padB = 28;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const maxVal = Math.max(100, cr.months[11].high * 1.08);

    const mapPts = function (field) {
      return cr.months.map(function (m, i) {
        return {
          x: padL + (i / 11) * innerW,
          y: padT + innerH - (m[field] / maxVal) * innerH,
          data: m
        };
      });
    };
    const ptsBase = mapPts('base');
    const ptsHigh = mapPts('high');
    const ptsLow = mapPts('low');

    const lineBase = buildSmoothPath(ptsBase);
    const areaBase = lineBase + ' L' + ptsBase[11].x.toFixed(1) + ',' + (padT + innerH) + ' L' + ptsBase[0].x.toFixed(1) + ',' + (padT + innerH) + ' Z';
    const lineHigh = buildSmoothPath(ptsHigh);
    const lineLow = buildSmoothPath(ptsLow);

    let gridHtml = '';
    for (let g = 0; g <= 3; g++) {
      const gy = padT + (g / 3) * innerH;
      const gv = maxVal * (1 - g / 3);
      gridHtml += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) + '" stroke="var(--border)" stroke-dasharray="3 4"/>';
      gridHtml += '<text x="' + (padL - 8) + '" y="' + (gy + 4).toFixed(1) + '" text-anchor="end" fill="var(--ink-muted)" font-size="10.5" font-family="var(--font-mono)">' + compactMoney(gv) + '</text>';
    }
    let xLabels = '';
    ptsBase.forEach(function (pt) {
      xLabels += '<text x="' + pt.x.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="var(--font-mono)">M' + pt.data.month + '</text>';
    });
    const hitW = innerW / 12;
    let hits = '';
    ptsBase.forEach(function (pt, idx) {
      hits += '<rect class="cr-hit" data-idx="' + idx + '" x="' + (pt.x - hitW / 2).toFixed(1) + '" y="' + padT + '" width="' + hitW.toFixed(1) + '" height="' + innerH + '" fill="transparent" style="cursor:crosshair"/>';
    });

    const last = ptsBase[11];
    svgEl.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svgEl.innerHTML = ''
      + '<defs><linearGradient id="crGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="var(--c-fed)" stop-opacity="0.22"/><stop offset="100%" stop-color="var(--c-fed)" stop-opacity="0.01"/></linearGradient></defs>'
      + gridHtml + xLabels
      + '<path d="' + areaBase + '" fill="url(#crGrad)"/>'
      + '<path d="' + lineHigh + '" fill="none" stroke="var(--c-net)" stroke-width="1.35" stroke-dasharray="3 4" opacity="0.72"/>'
      + '<path d="' + lineLow + '" fill="none" stroke="var(--ink-subtle)" stroke-width="1.35" stroke-dasharray="3 4" opacity="0.72"/>'
      + '<path d="' + lineBase + '" fill="none" stroke="var(--c-fed)" stroke-width="2.5" stroke-linecap="round"/>'
      + '<line id="cr-cross" x1="' + last.x.toFixed(1) + '" y1="' + padT + '" x2="' + last.x.toFixed(1) + '" y2="' + (padT + innerH) + '" stroke="var(--c-fed)" stroke-width="1" stroke-dasharray="2 3" opacity="0.7"/>'
      + '<circle id="cr-dot" cx="' + last.x.toFixed(1) + '" cy="' + last.y.toFixed(1) + '" r="4.8" fill="var(--surface)" stroke="var(--c-fed)" stroke-width="2.5"/>'
      + hits;

    function updateFocus(idx) {
      const pt = ptsBase[idx];
      if (!pt) return;
      const cross = svgEl.querySelector('#cr-cross');
      const dot = svgEl.querySelector('#cr-dot');
      if (cross) { cross.setAttribute('x1', pt.x.toFixed(1)); cross.setAttribute('x2', pt.x.toFixed(1)); }
      if (dot) { dot.setAttribute('cx', pt.x.toFixed(1)); dot.setAttribute('cy', pt.y.toFixed(1)); }
      if (readoutEl) {
        readoutEl.textContent = 'Month ' + pt.data.month + ' · ' + compactInt(pt.data.views) + ' views · ' + money(pt.data.base) + '/mo · Cum: ' + money(pt.data.cumulative);
      }
    }
    updateFocus(11);
    svgEl.querySelectorAll('.cr-hit').forEach(function (r) {
      r.addEventListener('mouseenter', function () { updateFocus(Number(r.dataset.idx)); });
      r.addEventListener('click', function () { updateFocus(Number(r.dataset.idx)); });
    });
  }

  // ── Main Studio Controller ───────────────────────────────────────────────
  function initStudio() {
    const root = document.getElementById('calc-studio');
    if (!root) return;

    const boot = Object.assign({
      mode: 'salary',
      payType: 'annual',
      gross: 100000,
      hourly: 48.08,
      hoursPerWeek: 40,
      state: 'CA',
      stateB: 'TX',
      localId: '',
      localB: '',
      filing: 'single',
      k401Pct: 6,
      age50Plus: false,
      bonus: 0,
      pretaxHealth: 2400,
      platform: 'youtube_long',
      niche: 'ai_tech',
      monthlyViews: 500000,
      tier1Pct: 70,
      growthPct: 8,
      customRpm: ''
    }, window.CALC_BOOT || {});

    // Hydrate URL query parameters if present
    const qs = new URLSearchParams(window.location.search);
    if (qs.get('mode')) boot.mode = qs.get('mode');
    if (qs.get('pay')) boot.payType = qs.get('pay');
    if (qs.get('gross')) boot.gross = Number(qs.get('gross')) || boot.gross;
    if (qs.get('hr')) boot.hourly = Number(qs.get('hr')) || boot.hourly;
    if (qs.get('hrs')) boot.hoursPerWeek = Number(qs.get('hrs')) || boot.hoursPerWeek;
    if (qs.get('state') && TAX_DATA.states[qs.get('state').toUpperCase()]) boot.state = qs.get('state').toUpperCase();
    if (qs.get('stateB') && TAX_DATA.states[qs.get('stateB').toUpperCase()]) boot.stateB = qs.get('stateB').toUpperCase();
    if (qs.get('filing') && TAX_DATA.federal.standardDeduction[qs.get('filing')] !== undefined) boot.filing = qs.get('filing');
    if (qs.has('k401')) boot.k401Pct = Number(qs.get('k401')) || 0;
    if (qs.has('hsa')) boot.pretaxHealth = Number(qs.get('hsa')) || 0;
    if (qs.get('local')) boot.localId = qs.get('local');
    if (qs.get('localB')) boot.localB = qs.get('localB');
    if (qs.get('age50') === '1') boot.age50Plus = true;
    if (qs.has('bonus')) boot.bonus = Number(qs.get('bonus')) || 0;
    if (qs.get('plat') && CREATOR_DATA.platforms[qs.get('plat')]) boot.platform = qs.get('plat');
    if (qs.get('niche') && CREATOR_DATA.niches[qs.get('niche')]) boot.niche = qs.get('niche');
    if (qs.get('views')) boot.monthlyViews = Number(qs.get('views')) || boot.monthlyViews;
    if (qs.has('tier1')) boot.tier1Pct = Number(qs.get('tier1'));
    if (qs.has('growth')) boot.growthPct = Number(qs.get('growth'));

    if (boot.payType === 'hourly') {
      boot.gross = Math.round(boot.hourly * boot.hoursPerWeek * 52);
    } else {
      boot.hourly = +(boot.gross / (boot.hoursPerWeek * 52)).toFixed(2);
    }

    const state = boot;
    let lastSalRes = null;
    let lastArbRes = null;
    let lastCreatorRes = null;

    // Populate all State <select> dropdowns once
    const stateOptionsHtml = Object.keys(TAX_DATA.states)
      .sort(function (a, b) { return TAX_DATA.states[a].name.localeCompare(TAX_DATA.states[b].name); })
      .map(function (code) {
        const s = TAX_DATA.states[code];
        const tag = s.type === 'none' ? '0% Tax' : (s.type === 'flat' ? (s.rate * 100).toFixed(2).replace(/\.00$/, '') + '% Flat' : 'Up to ' + (s.topRate * 100).toFixed(1) + '%');
        return '<option value="' + code + '">' + s.name + ' (' + code + ') — ' + tag + '</option>';
      }).join('');

    ['sal-state', 'arb-state-a', 'arb-state-b', 'cr-tax-state'].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.innerHTML = stateOptionsHtml;
    });

    // Populate Niche select
    const nicheSel = document.getElementById('cr-niche');
    if (nicheSel) {
      nicheSel.innerHTML = Object.keys(CREATOR_DATA.niches).map(function (k) {
        const n = CREATOR_DATA.niches[k];
        return '<option value="' + k + '">' + n.name + ' (' + n.mult.toFixed(2).replace(/\.00$/, '') + '× RPM)</option>';
      }).join('');
    }

    // ── Mode Switcher ──────────────────────────────────────────────────────
    function setMode(m) {
      state.mode = m;
      document.querySelectorAll('.mode-tab').forEach(function (b) {
        b.classList.toggle('active', b.dataset.mode === m);
        b.setAttribute('aria-selected', b.dataset.mode === m ? 'true' : 'false');
      });
      document.querySelectorAll('.studio-panel').forEach(function (p) {
        p.classList.toggle('active', p.id === 'panel-' + m);
      });
      const qcStrip = document.getElementById('quick-compare-strip');
      if (qcStrip) qcStrip.style.display = m === 'salary' ? '' : 'none';
      recalcAll();
    }

    document.querySelectorAll('.mode-tab').forEach(function (btn) {
      btn.addEventListener('click', function () { setMode(btn.dataset.mode); });
    });

    // ── Tab 1: Salary Studio Controls Binding ──────────────────────────────
    const elGrossIn = document.getElementById('sal-gross-input');
    const elGrossSl = document.getElementById('sal-gross-slider');
    const elHourlyIn = document.getElementById('sal-hourly-input');
    const elHourlySl = document.getElementById('sal-hourly-slider');
    const elHoursIn = document.getElementById('sal-hours-input');
    const elHoursSl = document.getElementById('sal-hours-slider');
    const elSalState = document.getElementById('sal-state');
    const elSalLocalGroup = document.getElementById('sal-local-group');
    const elSalLocal = document.getElementById('sal-local');
    const elAge50 = document.getElementById('sal-age50');
    const elBonusIn = document.getElementById('sal-bonus-input');
    const elK401In = document.getElementById('sal-k401-input');
    const elK401Sl = document.getElementById('sal-k401-slider');
    const elHsaIn = document.getElementById('sal-hsa-input');
    const elHsaSl = document.getElementById('sal-hsa-slider');

    function populateLocalSelect(selectEl, wrapEl, stateCode, currentId) {
      const cfg = TAX_DATA.localTaxes && TAX_DATA.localTaxes[stateCode];
      if (!cfg) {
        if (wrapEl) wrapEl.style.display = 'none';
        if (selectEl) selectEl.innerHTML = '';
        return '';
      }
      if (wrapEl) wrapEl.style.display = '';
      const validIds = cfg.options.map(function (o) { return o.id; });
      const resolved = validIds.indexOf(currentId) !== -1 ? currentId : cfg.default;
      if (selectEl) {
        selectEl.innerHTML = cfg.options.map(function (o) {
          return '<option value="' + o.id + '"' + (o.id === resolved ? ' selected' : '') + '>' + o.name + '</option>';
        }).join('');
        selectEl.value = resolved;
      }
      return resolved;
    }

    const elAnnualBox = document.getElementById('sal-annual-box');
    const elHourlyBox = document.getElementById('sal-hourly-box');

    function syncPayTypeUI() {
      const isHr = state.payType === 'hourly';
      if (elAnnualBox) elAnnualBox.style.display = isHr ? 'none' : '';
      if (elHourlyBox) elHourlyBox.style.display = isHr ? '' : 'none';
      document.querySelectorAll('[data-paytype]').forEach(function (b) {
        b.classList.toggle('active', b.dataset.paytype === state.payType);
      });
    }

    document.querySelectorAll('[data-paytype]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.payType = b.dataset.paytype;
        if (state.payType === 'hourly') {
          state.hourly = +(state.gross / (state.hoursPerWeek * 52)).toFixed(2);
        } else {
          state.gross = Math.round(state.hourly * state.hoursPerWeek * 52);
        }
        syncControlValues();
        recalcAll();
      });
    });

    // Salary preset chips
    document.querySelectorAll('[data-gross-preset]').forEach(function (c) {
      c.addEventListener('click', function () {
        state.gross = Number(c.dataset.grossPreset);
        state.hourly = +(state.gross / (state.hoursPerWeek * 52)).toFixed(2);
        syncControlValues();
        recalcAll();
      });
    });
    document.querySelectorAll('[data-hourly-preset]').forEach(function (c) {
      c.addEventListener('click', function () {
        state.hourly = Number(c.dataset.hourlyPreset);
        state.gross = Math.round(state.hourly * state.hoursPerWeek * 52);
        syncControlValues();
        recalcAll();
      });
    });

    // Filing status buttons (synced across Tab 1 & Tab 2)
    document.querySelectorAll('[data-filing]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.filing = b.dataset.filing;
        syncControlValues();
        recalcAll();
      });
    });

    if (elGrossSl) elGrossSl.addEventListener('input', function () {
      state.gross = Number(elGrossSl.value);
      state.hourly = +(state.gross / (state.hoursPerWeek * 52)).toFixed(2);
      if (elGrossIn) elGrossIn.value = fmtInt.format(state.gross);
      syncArbSharedInputs();
      paintSlider(elGrossSl);
      recalcAll();
    });
    if (elGrossIn) elGrossIn.addEventListener('input', function () {
      const cleaned = Number(elGrossIn.value.replace(/[^0-9.]/g, ''));
      if (!isNaN(cleaned)) {
        state.gross = Math.min(10000000, Math.max(0, cleaned));
        state.hourly = +(state.gross / (state.hoursPerWeek * 52)).toFixed(2);
        if (elGrossSl) { elGrossSl.value = Math.min(600000, state.gross); paintSlider(elGrossSl); }
        syncArbSharedInputs();
        recalcAll();
      }
    });
    if (elGrossIn) elGrossIn.addEventListener('blur', function () {
      elGrossIn.value = fmtInt.format(Math.round(state.gross));
    });

    if (elHourlySl) elHourlySl.addEventListener('input', function () {
      state.hourly = Number(elHourlySl.value);
      state.gross = Math.round(state.hourly * state.hoursPerWeek * 52);
      if (elHourlyIn) elHourlyIn.value = state.hourly.toFixed(2);
      paintSlider(elHourlySl);
      syncArbSharedInputs();
      recalcAll();
    });
    if (elHourlyIn) elHourlyIn.addEventListener('input', function () {
      const v = Number(elHourlyIn.value.replace(/[^0-9.]/g, ''));
      if (!isNaN(v)) {
        state.hourly = Math.min(2000, Math.max(0, v));
        state.gross = Math.round(state.hourly * state.hoursPerWeek * 52);
        if (elHourlySl) { elHourlySl.value = Math.min(250, state.hourly); paintSlider(elHourlySl); }
        syncArbSharedInputs();
        recalcAll();
      }
    });

    if (elHoursSl) elHoursSl.addEventListener('input', function () {
      state.hoursPerWeek = Number(elHoursSl.value);
      if (elHoursIn) elHoursIn.value = state.hoursPerWeek;
      if (state.payType === 'hourly') state.gross = Math.round(state.hourly * state.hoursPerWeek * 52);
      paintSlider(elHoursSl);
      recalcAll();
    });
    if (elHoursIn) elHoursIn.addEventListener('input', function () {
      const v = Number(elHoursIn.value);
      if (!isNaN(v) && v >= 1 && v <= 100) {
        state.hoursPerWeek = v;
        if (elHoursSl) { elHoursSl.value = v; paintSlider(elHoursSl); }
        if (state.payType === 'hourly') state.gross = Math.round(state.hourly * state.hoursPerWeek * 52);
        recalcAll();
      }
    });

    if (elSalState) elSalState.addEventListener('change', function () {
      state.state = elSalState.value;
      state.localId = '';
      if (state.state === state.stateB) {
        state.stateB = state.state === 'TX' ? 'CA' : 'TX';
        state.localB = '';
      }
      syncControlValues();
      recalcAll();
    });
    if (elSalLocal) elSalLocal.addEventListener('change', function () {
      state.localId = elSalLocal.value;
      if (elArbLocalA) elArbLocalA.value = state.localId;
      recalcAll();
    });
    if (elAge50) elAge50.addEventListener('change', function () {
      state.age50Plus = Boolean(elAge50.checked);
      recalcAll();
    });
    if (elBonusIn) {
      elBonusIn.addEventListener('input', function () {
        const v = Number(elBonusIn.value.replace(/[^0-9.]/g, ''));
        if (!isNaN(v)) {
          state.bonus = Math.min(5000000, Math.max(0, v));
          document.querySelectorAll('[data-bonus-preset]').forEach(function (c) {
            c.classList.toggle('active', Math.round(state.bonus) === Number(c.dataset.bonusPreset));
          });
          recalcAll();
        }
      });
      elBonusIn.addEventListener('blur', function () {
        elBonusIn.value = fmtInt.format(Math.round(state.bonus));
      });
    }
    document.querySelectorAll('[data-bonus-preset]').forEach(function (c) {
      c.addEventListener('click', function () {
        state.bonus = Number(c.dataset.bonusPreset) || 0;
        syncControlValues();
        recalcAll();
      });
    });

    if (elK401Sl) elK401Sl.addEventListener('input', function () {
      state.k401Pct = Number(elK401Sl.value);
      if (elK401In) elK401In.value = state.k401Pct;
      paintSlider(elK401Sl);
      recalcAll();
    });
    if (elK401In) elK401In.addEventListener('input', function () {
      const v = Number(elK401In.value);
      if (!isNaN(v)) {
        state.k401Pct = Math.min(50, Math.max(0, v));
        if (elK401Sl) { elK401Sl.value = Math.min(30, state.k401Pct); paintSlider(elK401Sl); }
        recalcAll();
      }
    });

    if (elHsaSl) elHsaSl.addEventListener('input', function () {
      state.pretaxHealth = Number(elHsaSl.value);
      if (elHsaIn) elHsaIn.value = fmtInt.format(state.pretaxHealth);
      paintSlider(elHsaSl);
      recalcAll();
    });
    if (elHsaIn) elHsaIn.addEventListener('input', function () {
      const v = Number(elHsaIn.value.replace(/[^0-9]/g, ''));
      if (!isNaN(v)) {
        state.pretaxHealth = Math.min(30000, Math.max(0, v));
        if (elHsaSl) { elHsaSl.value = Math.min(15000, state.pretaxHealth); paintSlider(elHsaSl); }
        recalcAll();
      }
    });

    // ── Hover Focus Isolation on Tab 1 & Tab 2 Waterfalls ──────────────────
    function bindHoverIsolation(containerEl, spotlightEl, getResFn) {
      if (!containerEl) return;
      function activate(segKey) {
        const res = getResFn();
        if (!res) return;
        containerEl.classList.add('wf-hovering');
        containerEl.querySelectorAll('[data-seg]').forEach(function (el) {
          el.classList.toggle('is-active', el.dataset.seg === segKey);
        });
        if (spotlightEl) {
          const meta = SEG_META.find(function (m) { return m.key === segKey; });
          const valMap = { net: res.netAnnual, fed: res.fedTax, state: res.stateTax, local: res.localTax || 0, sdi: res.sdiTax || 0, fica: res.ficaTax, pretax: res.totalPretax };
          const v = valMap[segKey] || 0;
          const share = res.gross > 0 ? v / res.gross : 0;
          spotlightEl.classList.add('active');
          spotlightEl.innerHTML = '<span class="spotlight-left"><span class="dot ' + meta.dot + '"></span>' + meta.label + '</span>'
            + '<span class="spotlight-metrics">'
            + '<span>Annual <strong>' + money(v) + '</strong></span>'
            + '<span>Monthly <strong>' + money(v / 12) + '</strong></span>'
            + '<span>Bi-Weekly <strong>' + money(v / 26) + '</strong></span>'
            + '<span>Share <strong>' + pct(share) + '</strong></span>'
            + '</span>';
        }
      }
      function clear() {
        containerEl.classList.remove('wf-hovering');
        containerEl.querySelectorAll('[data-seg].is-active').forEach(function (el) { el.classList.remove('is-active'); });
        if (spotlightEl) {
          spotlightEl.classList.remove('active');
          spotlightEl.innerHTML = '<span class="spotlight-left" style="color:var(--ink-muted);font-weight:500;">Hover any bar segment or ledger row to isolate its exact Annual, Monthly &amp; Bi-Weekly figures</span>';
        }
      }
      containerEl.addEventListener('mouseover', function (e) {
        const t = e.target.closest('[data-seg]');
        if (t && containerEl.contains(t)) activate(t.dataset.seg);
      });
      containerEl.addEventListener('focusin', function (e) {
        const t = e.target.closest('[data-seg]');
        if (t && containerEl.contains(t)) activate(t.dataset.seg);
      });
      containerEl.addEventListener('mouseleave', clear);
      containerEl.addEventListener('focusout', function (e) {
        if (!containerEl.contains(e.relatedTarget)) clear();
      });
    }

    bindHoverIsolation(
      document.getElementById('sal-wf-zone'),
      document.getElementById('sal-spotlight'),
      function () { return lastSalRes; }
    );
    bindHoverIsolation(
      document.getElementById('arb-wf-zone'),
      null,
      function () { return lastArbRes ? lastArbRes.b : null; }
    );

    // ── Tab 2: Dual-State Arbitrage Controls ───────────────────────────────
    const elArbA = document.getElementById('arb-state-a');
    const elArbB = document.getElementById('arb-state-b');
    const elArbLocalAWrap = document.getElementById('arb-local-a-wrap');
    const elArbLocalA = document.getElementById('arb-local-a');
    const elArbLocalBWrap = document.getElementById('arb-local-b-wrap');
    const elArbLocalB = document.getElementById('arb-local-b');
    const elArbSwap = document.getElementById('arb-swap');
    const elArbGrossIn = document.getElementById('arb-gross-input');
    const elArbGrossSl = document.getElementById('arb-gross-slider');

    function syncArbSharedInputs() {
      if (elArbGrossIn && document.activeElement !== elArbGrossIn) elArbGrossIn.value = fmtInt.format(Math.round(state.gross));
      if (elArbGrossSl) { elArbGrossSl.value = Math.min(600000, state.gross); paintSlider(elArbGrossSl); }
    }

    if (elArbA) elArbA.addEventListener('change', function () {
      state.state = elArbA.value;
      state.localId = '';
      syncControlValues();
      recalcAll();
    });
    if (elArbB) elArbB.addEventListener('change', function () {
      state.stateB = elArbB.value;
      state.localB = '';
      syncControlValues();
      recalcAll();
    });
    if (elArbLocalA) elArbLocalA.addEventListener('change', function () {
      state.localId = elArbLocalA.value;
      if (elSalLocal) elSalLocal.value = state.localId;
      recalcAll();
    });
    if (elArbLocalB) elArbLocalB.addEventListener('change', function () {
      state.localB = elArbLocalB.value;
      recalcAll();
    });
    if (elArbSwap) elArbSwap.addEventListener('click', function () {
      const tmp = state.state; state.state = state.stateB; state.stateB = tmp;
      const tmpL = state.localId; state.localId = state.localB; state.localB = tmpL;
      syncControlValues();
      recalcAll();
    });
    if (elArbGrossSl) elArbGrossSl.addEventListener('input', function () {
      state.gross = Number(elArbGrossSl.value);
      state.hourly = +(state.gross / (state.hoursPerWeek * 52)).toFixed(2);
      if (elArbGrossIn) elArbGrossIn.value = fmtInt.format(state.gross);
      if (elGrossIn) elGrossIn.value = fmtInt.format(state.gross);
      if (elGrossSl) { elGrossSl.value = Math.min(600000, state.gross); paintSlider(elGrossSl); }
      paintSlider(elArbGrossSl);
      recalcAll();
    });
    if (elArbGrossIn) elArbGrossIn.addEventListener('input', function () {
      const v = Number(elArbGrossIn.value.replace(/[^0-9]/g, ''));
      if (!isNaN(v)) {
        state.gross = Math.min(10000000, Math.max(0, v));
        if (elArbGrossSl) { elArbGrossSl.value = Math.min(600000, state.gross); paintSlider(elArbGrossSl); }
        if (elGrossIn) elGrossIn.value = fmtInt.format(state.gross);
        if (elGrossSl) { elGrossSl.value = Math.min(600000, state.gross); paintSlider(elGrossSl); }
        recalcAll();
      }
    });
    document.querySelectorAll('[data-arb-pair]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        const parts = chip.dataset.arbPair.split('-');
        state.state = parts[0];
        state.stateB = parts[1];
        state.localId = chip.dataset.arbLocalA || '';
        state.localB = chip.dataset.arbLocalB || '';
        syncControlValues();
        recalcAll();
      });
    });

    // ── Tab 3: Creator RPM Controls ────────────────────────────────────────
    const elCrViewsIn = document.getElementById('cr-views-input');
    const elCrViewsSl = document.getElementById('cr-views-slider');
    const elCrTier1In = document.getElementById('cr-tier1-input');
    const elCrTier1Sl = document.getElementById('cr-tier1-slider');
    const elCrGrowthIn = document.getElementById('cr-growth-input');
    const elCrGrowthSl = document.getElementById('cr-growth-slider');
    const elCrCustomRpm = document.getElementById('cr-custom-rpm');
    const elCrTaxState = document.getElementById('cr-tax-state');

    document.querySelectorAll('[data-platform]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.platform = btn.dataset.platform;
        state.customRpm = '';
        if (elCrCustomRpm) elCrCustomRpm.value = '';
        syncControlValues();
        recalcAll();
      });
    });
    if (nicheSel) nicheSel.addEventListener('change', function () {
      state.niche = nicheSel.value;
      recalcAll();
    });
    if (elCrViewsSl) elCrViewsSl.addEventListener('input', function () {
      state.monthlyViews = sliderToViews(elCrViewsSl.value);
      if (elCrViewsIn) elCrViewsIn.value = fmtInt.format(state.monthlyViews);
      paintSlider(elCrViewsSl);
      recalcAll();
    });
    if (elCrViewsIn) elCrViewsIn.addEventListener('input', function () {
      const v = Number(elCrViewsIn.value.replace(/[^0-9]/g, ''));
      if (!isNaN(v)) {
        state.monthlyViews = Math.min(500000000, Math.max(0, v));
        if (elCrViewsSl) { elCrViewsSl.value = viewsToSlider(state.monthlyViews); paintSlider(elCrViewsSl); }
        recalcAll();
      }
    });
    document.querySelectorAll('[data-views-preset]').forEach(function (c) {
      c.addEventListener('click', function () {
        state.monthlyViews = Number(c.dataset.viewsPreset);
        syncControlValues();
        recalcAll();
      });
    });
    if (elCrTier1Sl) elCrTier1Sl.addEventListener('input', function () {
      state.tier1Pct = Number(elCrTier1Sl.value);
      if (elCrTier1In) elCrTier1In.value = state.tier1Pct;
      paintSlider(elCrTier1Sl);
      recalcAll();
    });
    if (elCrTier1In) elCrTier1In.addEventListener('input', function () {
      const v = Number(elCrTier1In.value);
      if (!isNaN(v)) {
        state.tier1Pct = Math.min(100, Math.max(0, v));
        if (elCrTier1Sl) { elCrTier1Sl.value = state.tier1Pct; paintSlider(elCrTier1Sl); }
        recalcAll();
      }
    });
    if (elCrGrowthSl) elCrGrowthSl.addEventListener('input', function () {
      state.growthPct = Number(elCrGrowthSl.value);
      if (elCrGrowthIn) elCrGrowthIn.value = state.growthPct;
      paintSlider(elCrGrowthSl);
      recalcAll();
    });
    if (elCrGrowthIn) elCrGrowthIn.addEventListener('input', function () {
      const v = Number(elCrGrowthIn.value);
      if (!isNaN(v)) {
        state.growthPct = Math.min(40, Math.max(-15, v));
        if (elCrGrowthSl) { elCrGrowthSl.value = Math.min(25, Math.max(0, state.growthPct)); paintSlider(elCrGrowthSl); }
        recalcAll();
      }
    });
    if (elCrCustomRpm) elCrCustomRpm.addEventListener('input', function () {
      state.customRpm = elCrCustomRpm.value.trim();
      recalcAll();
    });
    if (elCrTaxState) elCrTaxState.addEventListener('change', function () {
      state.state = elCrTaxState.value;
      if (elSalState) elSalState.value = state.state;
      recalcAll();
    });

    // ── Copy Summary & Share Scenario URL ──────────────────────────────────
    function buildShareUrl() {
      const u = new URL(window.location.href);
      u.search = '';
      u.searchParams.set('mode', state.mode);
      if (state.mode === 'creator') {
        u.searchParams.set('plat', state.platform);
        u.searchParams.set('niche', state.niche);
        u.searchParams.set('views', String(Math.round(state.monthlyViews)));
        u.searchParams.set('tier1', String(Math.round(state.tier1Pct)));
        u.searchParams.set('growth', String(state.growthPct));
        u.searchParams.set('state', state.state);
      } else {
        u.searchParams.set('gross', String(Math.round(state.gross)));
        u.searchParams.set('state', state.state);
        if (state.mode === 'arbitrage') u.searchParams.set('stateB', state.stateB);
        u.searchParams.set('filing', state.filing);
        u.searchParams.set('k401', String(state.k401Pct));
        u.searchParams.set('hsa', String(Math.round(state.pretaxHealth)));
        if (state.localId) u.searchParams.set('local', state.localId);
        if (state.mode === 'arbitrage' && state.localB) u.searchParams.set('localB', state.localB);
        if (state.age50Plus) u.searchParams.set('age50', '1');
        if (state.bonus > 0) u.searchParams.set('bonus', String(Math.round(state.bonus)));
        if (state.payType === 'hourly') {
          u.searchParams.set('pay', 'hourly');
          u.searchParams.set('hr', String(state.hourly));
          u.searchParams.set('hrs', String(state.hoursPerWeek));
        }
      }
      return u.toString();
    }

    function flashBtn(btn, msg) {
      if (!btn) return;
      const orig = btn.innerHTML;
      btn.classList.add('copied');
      btn.textContent = msg;
      setTimeout(function () {
        btn.classList.remove('copied');
        btn.innerHTML = orig;
      }, 1700);
    }

    function copyText(text, btn, msg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { flashBtn(btn, msg); }).catch(function () { flashBtn(btn, msg); });
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        flashBtn(btn, msg);
      }
    }

    document.querySelectorAll('[data-action="share-url"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const url = buildShareUrl();
        try { window.history.replaceState(null, '', url); } catch (e) {}
        copyText(url, btn, 'Link Copied ✓');
      });
    });

    document.querySelectorAll('[data-action="copy-summary"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const url = buildShareUrl();
        let txt = '';
        if (state.mode === 'salary' && lastSalRes) {
          const r = lastSalRes;
          txt = 'QingJiao Calc — 2026 Take-Home Summary (' + r.stateName + ', ' + r.filing.toUpperCase() + ')\n'
            + 'Gross Annual: ' + money(r.gross) + '\n'
            + 'Net Take-Home: ' + money(r.netAnnual) + '/yr (' + money(r.netMonthly) + '/mo · ' + money(r.netBiweekly) + '/bi-weekly)\n'
            + 'Federal Tax: ' + money(r.fedTax) + ' (' + pct(r.effFedRate) + ')\n'
            + r.stateName + ' State Tax: ' + money(r.stateTax) + ' (' + pct(r.effStateRate) + ')\n'
            + 'FICA: ' + money(r.ficaTax) + ' (' + pct(r.effFicaRate) + ')\n'
            + '401(k) & Pre-Tax: ' + money(r.totalPretax) + '\n'
            + 'Shareable Model: ' + url;
        } else if (state.mode === 'arbitrage' && lastArbRes) {
          const a = lastArbRes;
          txt = 'QingJiao Calc — 2026 Dual-State Tax Arbitrage (' + a.a.stateName + ' vs ' + a.b.stateName + ')\n'
            + 'Gross Salary: ' + money(a.a.gross) + ' (' + a.a.filing.toUpperCase() + ')\n'
            + a.a.stateName + ' Net: ' + money(a.a.netAnnual) + '/yr\n'
            + a.b.stateName + ' Net: ' + money(a.b.netAnnual) + '/yr\n'
            + 'Annual Savings: ' + money(a.absAnnualDelta) + '/yr (' + money(a.absAnnualDelta / 12) + '/mo)\n'
            + '10-Yr Compounded @ 7%: ' + money(a.tenYearCompounded) + '\n'
            + 'Shareable Model: ' + url;
        } else if (state.mode === 'creator' && lastCreatorRes) {
          const c = lastCreatorRes;
          txt = 'QingJiao Calc — Creator RPM Revenue Model (' + c.platName + ' · ' + c.nicheName + ')\n'
            + 'Monthly Views: ' + fmtInt.format(c.monthlyViews) + ' (Tier-1: ' + c.tier1Pct + '%)\n'
            + 'Effective RPM: ' + money(c.effectiveRpm, 2) + '\n'
            + 'Est. Monthly Revenue: ' + money(c.monthlyRev) + '\n'
            + 'Annual Run-Rate: ' + money(c.annualRunRate) + '\n'
            + '12-Mo Projected Total (' + c.growthPct + '%/mo growth): ' + money(c.projected12MoTotal) + '\n'
            + 'Shareable Model: ' + url;
        }
        copyText(txt, btn, 'Summary Copied ✓');
      });
    });

    document.querySelectorAll('[data-action="export-csv"]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!lastSalRes) return;
        const r = lastSalRes;
        const rows = [
          ['Component', 'Annual_USD', 'Monthly_USD', 'BiWeekly_USD', 'Hourly_USD', 'Pct_of_Gross'],
          ['Gross Compensation', r.gross, r.gross / 12, r.gross / 26, r.grossHourly, 100],
          ['401(k) Pre-Tax', r.k401, r.k401 / 12, r.k401 / 26, r.k401 / 2080, r.gross ? (r.k401 / r.gross) * 100 : 0],
          ['Health / HSA Pre-Tax', r.pretaxHealth, r.pretaxHealth / 12, r.pretaxHealth / 26, r.pretaxHealth / 2080, r.gross ? (r.pretaxHealth / r.gross) * 100 : 0],
          ['Federal Income Tax', r.fedTax, r.fedTax / 12, r.fedTax / 26, r.fedTax / 2080, r.effFedRate * 100],
          [r.stateName + ' State Tax', r.stateTax, r.stateTax / 12, r.stateTax / 26, r.stateTax / 2080, r.effStateRate * 100],
          ['Local / City Tax (' + (r.localName || 'None') + ')', r.localTax, r.localTax / 12, r.localTax / 26, r.localTax / 2080, r.effLocalRate * 100],
          ['State SDI / Paid Leave', r.sdiTax, r.sdiTax / 12, r.sdiTax / 26, r.sdiTax / 2080, r.effSdiRate * 100],
          ['FICA (Social Security + Medicare)', r.ficaTax, r.ficaTax / 12, r.ficaTax / 26, r.ficaTax / 2080, r.effFicaRate * 100],
          ['Net Take-Home Pay', r.netAnnual, r.netMonthly, r.netBiweekly, r.netHourly, r.keptPct * 100]
        ];
        const csv = rows.map(function (row, idx) {
          if (idx === 0) return row.join(',');
          return '"' + String(row[0]).replace(/"/g, '""') + '",' + row.slice(1).map(function (n) { return Number(n).toFixed(2); }).join(',');
        }).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'qingjiao-calc-2026-' + r.stateCode.toLowerCase() + '-' + Math.round(r.gross) + '.csv';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
        flashBtn(btn, 'CSV Saved ✓');
      });
    });

    document.querySelectorAll('[data-action="print-paystub"]').forEach(function (btn) {
      btn.addEventListener('click', function () { window.print(); });
    });

    // ── Sync Inputs from State ─────────────────────────────────────────────
    function syncControlValues() {
      syncPayTypeUI();
      if (elGrossIn) elGrossIn.value = fmtInt.format(Math.round(state.gross));
      if (elGrossSl) { elGrossSl.value = Math.min(600000, state.gross); paintSlider(elGrossSl); }
      if (elHourlyIn) elHourlyIn.value = Number(state.hourly).toFixed(2);
      if (elHourlySl) { elHourlySl.value = Math.min(250, state.hourly); paintSlider(elHourlySl); }
      if (elHoursIn) elHoursIn.value = state.hoursPerWeek;
      if (elHoursSl) { elHoursSl.value = state.hoursPerWeek; paintSlider(elHoursSl); }
      if (elSalState) elSalState.value = state.state;
      if (elArbA) elArbA.value = state.state;
      if (elArbB) elArbB.value = state.stateB;
      state.localId = populateLocalSelect(elSalLocal, elSalLocalGroup, state.state, state.localId);
      populateLocalSelect(elArbLocalA, elArbLocalAWrap, state.state, state.localId);
      state.localB = populateLocalSelect(elArbLocalB, elArbLocalBWrap, state.stateB, state.localB);
      if (elCrTaxState) elCrTaxState.value = state.state;
      if (elK401In) elK401In.value = state.k401Pct;
      if (elK401Sl) { elK401Sl.value = Math.min(30, state.k401Pct); paintSlider(elK401Sl); }
      if (elAge50) elAge50.checked = Boolean(state.age50Plus);
      if (elBonusIn && document.activeElement !== elBonusIn) elBonusIn.value = fmtInt.format(Math.round(state.bonus));
      document.querySelectorAll('[data-bonus-preset]').forEach(function (c) {
        c.classList.toggle('active', Math.round(state.bonus) === Number(c.dataset.bonusPreset));
      });
      if (elHsaIn) elHsaIn.value = fmtInt.format(state.pretaxHealth);
      if (elHsaSl) { elHsaSl.value = Math.min(15000, state.pretaxHealth); paintSlider(elHsaSl); }
      syncArbSharedInputs();

      document.querySelectorAll('[data-filing]').forEach(function (b) {
        b.classList.toggle('active', b.dataset.filing === state.filing);
      });
      document.querySelectorAll('[data-gross-preset]').forEach(function (c) {
        c.classList.toggle('active', Math.round(state.gross) === Number(c.dataset.grossPreset));
      });
      document.querySelectorAll('[data-hourly-preset]').forEach(function (c) {
        c.classList.toggle('active', Math.abs(state.hourly - Number(c.dataset.hourlyPreset)) < 0.05);
      });
      document.querySelectorAll('[data-arb-pair]').forEach(function (c) {
        c.classList.toggle('active', c.dataset.arbPair === state.state + '-' + state.stateB);
      });
      document.querySelectorAll('[data-platform]').forEach(function (b) {
        b.classList.toggle('active', b.dataset.platform === state.platform);
      });
      if (nicheSel) nicheSel.value = state.niche;
      if (elCrViewsIn) elCrViewsIn.value = fmtInt.format(Math.round(state.monthlyViews));
      if (elCrViewsSl) { elCrViewsSl.value = viewsToSlider(state.monthlyViews); paintSlider(elCrViewsSl); }
      if (elCrTier1In) elCrTier1In.value = state.tier1Pct;
      if (elCrTier1Sl) { elCrTier1Sl.value = state.tier1Pct; paintSlider(elCrTier1Sl); }
      if (elCrGrowthIn) elCrGrowthIn.value = state.growthPct;
      if (elCrGrowthSl) { elCrGrowthSl.value = Math.min(25, Math.max(0, state.growthPct)); paintSlider(elCrGrowthSl); }
      document.querySelectorAll('[data-views-preset]').forEach(function (c) {
        c.classList.toggle('active', Math.round(state.monthlyViews) === Number(c.dataset.viewsPreset));
      });
    }

    // ── Live Recalculation & DOM Render ────────────────────────────────────
    function renderSalaryStudio() {
      const r = calculateSalary(state);
      lastSalRes = r;

      // State badge inside control col
      const stInfo = document.getElementById('sal-state-info');
      if (stInfo) {
        const cls = r.stateType === 'none' ? 'zero' : (r.stateType === 'flat' ? 'flat' : 'prog');
        const label = r.stateType === 'none' ? '0% State Income Tax' : (r.stateType === 'flat' ? pct(TAX_DATA.states[r.stateCode].rate, 2) + ' Flat' : 'Progressive · Top ' + pct(TAX_DATA.states[r.stateCode].topRate, 1));
        stInfo.innerHTML = '<span>' + r.stateSummary + '</span><span class="tax-badge ' + cls + '">' + label + '</span>';
      }

      const k401Note = document.getElementById('sal-k401-note');
      if (k401Note) {
        k401Note.textContent = money(r.k401) + '/yr';
      }
      const capBadge = document.getElementById('sal-k401-cap-badge');
      const capHint = document.getElementById('sal-k401-hint');
      if (capBadge) {
        capBadge.style.display = r.k401Capped ? '' : 'none';
        capBadge.textContent = 'IRS Cap Applied (' + money(r.irs401kCap) + ')';
      }
      if (capHint) {
        capHint.style.display = r.k401Capped ? 'none' : '';
        capHint.textContent = '2026 IRS limit ' + money(r.irs401kCap);
      }

      // Smooth ticker hero metrics
      animateNumber(document.getElementById('out-net-annual'), r.netAnnual, function (v) { return money(v); });
      animateNumber(document.getElementById('out-net-monthly'), r.netMonthly, function (v) { return money(v); });
      animateNumber(document.getElementById('out-net-biweekly'), r.netBiweekly, function (v) { return money(v); });
      animateNumber(document.getElementById('out-net-hourly'), r.netHourly, function (v) { return money(v, 2); });

      const keptEl = document.getElementById('out-kept-pct');
      if (keptEl) keptEl.textContent = pct(r.keptPct) + ' Kept';
      const hrSub = document.getElementById('out-gross-hourly');
      if (hrSub) hrSub.textContent = 'vs ' + money(r.grossHourly, 2) + '/hr gross';

      const setTxt = function (id, txt) { const e = document.getElementById(id); if (e) e.textContent = txt; };
      setTxt('out-eff-total', pct(r.effTotalRate));
      setTxt('out-eff-fed', pct(r.effFedRate));
      setTxt('out-eff-state', pct(r.effStateRate));
      setTxt('out-marg-fed', pct(r.fedMarginal, 0));
      setTxt('out-marg-state', pct(r.stateMarginal, 2));
      setTxt('out-state-lbl', r.stateName + ' Tax');

      const showLocal = r.localTax > 0.5;
      const showSdi = r.sdiTax > 0.5;
      const setVis = function (id, show) { const e = document.getElementById(id); if (e) e.style.display = show ? '' : 'none'; };
      setVis('pill-local', showLocal);
      setVis('leg-item-local', showLocal);
      setVis('row-local', showLocal);
      setTxt('out-local-lbl', r.localName || 'Local');
      setTxt('out-eff-local', pct(r.effLocalRate));

      setVis('pill-sdi', showSdi);
      setVis('leg-item-sdi', showSdi);
      setVis('row-sdi', showSdi);
      setTxt('out-eff-sdi', pct(r.effSdiRate, 2));

      // SVG Waterfall Bar
      renderWaterfallSVG(document.getElementById('sal-wf-svg'), r);

      // Legend shares
      const shareMap = {
        net: r.netAnnual, fed: r.fedTax, state: r.stateTax, local: r.localTax, sdi: r.sdiTax, fica: r.ficaTax, pretax: r.totalPretax
      };
      Object.keys(shareMap).forEach(function (k) {
        setTxt('leg-' + k, pct(r.gross > 0 ? shareMap[k] / r.gross : 0));
      });

      // Ledger Rows
      const fillRow = function (prefix, val) {
        setTxt(prefix + '-yr', money(val));
        setTxt(prefix + '-mo', money(val / 12));
        setTxt(prefix + '-bw', money(val / 26));
        setTxt(prefix + '-pct', pct(r.gross > 0 ? val / r.gross : 0));
      };
      fillRow('row-gross', r.gross);
      fillRow('row-pretax', r.totalPretax);
      fillRow('row-fed', r.fedTax);
      fillRow('row-state', r.stateTax);
      fillRow('row-local', r.localTax);
      fillRow('row-sdi', r.sdiTax);
      fillRow('row-fica', r.ficaTax);
      fillRow('row-net', r.netAnnual);

      const grossSubEl = document.getElementById('row-gross-sub');
      if (grossSubEl) {
        if (r.bonus > 0) {
          grossSubEl.style.display = '';
          grossSubEl.textContent = 'Base ' + money(r.baseGross) + ' + Bonus/RSU ' + money(r.bonus);
        } else {
          grossSubEl.style.display = 'none';
        }
      }
      setTxt('row-fed-sub', r.bonus > 0
        ? ('2026 brackets ' + money(r.fedRegTax) + ' + Bonus/RSU ' + money(r.fedBonusTax))
        : '2026 IRS progressive brackets');
      setTxt('row-state-sub', r.stateName + ' (' + pct(r.effStateRate) + ' eff.)');
      setTxt('row-local-sub', (r.localName || 'Local') + ' (' + pct(r.effLocalRate) + ' eff.)');
      setTxt('row-sdi-sub', r.sdiLabel || 'Mandatory State Disability / Paid Leave');
      setTxt('row-fica-sub', 'SS ' + money(r.ssTax) + ' · Med ' + money(r.medTax));
      setTxt('row-pretax-sub', '401(k) ' + money(r.k401) + ' · Health/HSA ' + money(r.pretaxHealth));

      // Update Print Paystub Header
      const filingLabels = { single: 'Single', married: 'Married Filing Jointly', mfs: 'Married Filing Separately', hoh: 'Head of Household' };
      const jurisTxt = r.stateName + (showLocal ? ' · ' + r.localName : '');
      setTxt('print-subtitle', jurisTxt + ' · ' + (filingLabels[r.filing] || r.filing));
      setTxt('pm-juris', jurisTxt);
      setTxt('pm-filing', filingLabels[r.filing] || r.filing);
      setTxt('pm-comp', money(r.baseGross) + ' / ' + money(r.bonus));
      setTxt('pm-pretax', money(r.totalPretax) + '/yr');

      // Federal Bracket Breakdown micro-bars
      const bWrap = document.getElementById('fed-bracket-bars');
      if (bWrap) {
        if (!r.fedBreakdown.length) {
          bWrap.innerHTML = '<div style="font-size:12.5px;color:var(--ink-muted);">Income falls entirely within the 2026 Standard Deduction (' + money(TAX_DATA.federal.standardDeduction[r.filing]) + '). $0 Federal tax.</div>';
        } else {
          const maxSliceTax = Math.max(1, r.fedTax);
          bWrap.innerHTML = r.fedBreakdown.map(function (b) {
            const w = Math.max(3, (b.tax / maxSliceTax) * 100);
            return '<div class="b-row">'
              + '<span class="b-rate">' + Math.round(b.rate * 100) + '%</span>'
              + '<span class="b-track"><span class="b-fill" style="width:' + w.toFixed(1) + '%"></span></span>'
              + '<span class="b-amt">' + money(b.tax) + '</span>'
              + '</div>';
          }).join('');
        }
      }

      // Instant Dual-State Comparison Strip
      const qcGrid = document.getElementById('qc-grid');
      const qcCur = document.getElementById('qc-current-label');
      if (qcCur) qcCur.textContent = money(r.gross) + ' in ' + r.stateName + ' vs benchmark states';
      if (qcGrid) {
        const zeroStates = ['TX', 'FL', 'WA', 'NV'];
        const peerPool = r.stateType === 'none'
          ? ['CA', 'NY', 'IL', 'CO', 'MA']
          : zeroStates.concat(['CO', 'NC', 'NY', 'CA']);
        const picks = [];
        for (let i = 0; i < peerPool.length && picks.length < 4; i++) {
          if (peerPool[i] !== r.stateCode && picks.indexOf(peerPool[i]) === -1) picks.push(peerPool[i]);
        }
        qcGrid.innerHTML = picks.map(function (code) {
          const alt = calculateSalary(Object.assign({}, state, { state: code }));
          const diff = alt.netAnnual - r.netAnnual;
          const cls = diff > 25 ? 'pos' : (diff < -25 ? 'neg' : 'flat');
          const diffStr = diff > 25 ? '+' + compactMoney(diff) + '/yr' : (diff < -25 ? compactMoney(diff) + '/yr' : '$0 delta');
          return '<button type="button" class="qc-card" data-jump-arb="' + code + '">'
            + '<span class="qc-card-top"><span class="qc-state">' + alt.stateName + '</span><span class="qc-delta ' + cls + '">' + diffStr + '</span></span>'
            + '<span class="qc-net">' + money(alt.netAnnual) + '<span style="font-size:11.5px;font-weight:500;color:var(--ink-muted);">/yr net</span></span>'
            + '<span class="qc-cta">Compare ' + r.stateCode + ' vs ' + code + ' →</span>'
            + '</button>';
        }).join('');
        qcGrid.querySelectorAll('[data-jump-arb]').forEach(function (card) {
          card.addEventListener('click', function () {
            state.stateB = card.dataset.jumpArb;
            syncControlValues();
            setMode('arbitrage');
          });
        });
      }
    }

    function renderArbitrageStudio() {
      const arb = calculateArbitrage({
        gross: state.gross,
        bonus: state.bonus,
        stateA: state.state,
        stateB: state.stateB,
        localA: state.localId,
        localB: state.localB,
        filing: state.filing,
        k401Pct: state.k401Pct,
        age50Plus: state.age50Plus,
        pretaxHealth: state.pretaxHealth,
        hoursPerWeek: state.hoursPerWeek
      });
      lastArbRes = arb;

      const setTxt = function (id, txt) { const e = document.getElementById(id); if (e) e.textContent = txt; };
      const labelFor = function (res) { return res.localTax > 0.5 && res.localName ? (res.stateName + ' · ' + res.localName) : res.stateName; };
      const lblA = labelFor(arb.a);
      const lblB = labelFor(arb.b);
      const nonFedA = arb.a.stateTax + arb.a.localTax + arb.a.sdiTax;
      const nonFedB = arb.b.stateTax + arb.b.localTax + arb.b.sdiTax;

      const callout = document.getElementById('arb-hero-callout');
      if (arb.winner) {
        if (callout) callout.classList.remove('neutral');
        setTxt('arb-winner-kicker', 'More Take-Home in ' + labelFor(arb.winner));
        animateNumber(document.getElementById('arb-delta-yr'), arb.absAnnualDelta, function (v) { return '+' + money(v); });
        setTxt('arb-delta-mo', '+' + money(arb.absAnnualDelta / 12) + ' / month extra vs ' + labelFor(arb.loser));
      } else {
        if (callout) callout.classList.add('neutral');
        setTxt('arb-winner-kicker', lblA + ' & ' + lblB + ' Tie');
        animateNumber(document.getElementById('arb-delta-yr'), 0, function (v) { return money(v); });
        setTxt('arb-delta-mo', 'Identical 2026 take-home pay ($0 state/local/SDI delta)');
      }

      animateNumber(document.getElementById('arb-10yr'), arb.tenYearCompounded, function (v) { return '+' + money(v); });
      setTxt('arb-20yr', '20-yr @ 7%: +' + money(arb.twentyYearCompounded));
      setTxt('arb-tax-diff', money(Math.abs(nonFedA - nonFedB)) + '/yr');
      setTxt('arb-eff-diff', arb.a.stateCode + ' ' + pct(arb.a.gross ? nonFedA / arb.a.gross : 0) + ' vs ' + arb.b.stateCode + ' ' + pct(arb.b.gross ? nonFedB / arb.b.gross : 0) + ' non-fed eff.');

      // Dual SVG waterfalls
      setTxt('arb-wf-name-a', lblA);
      setTxt('arb-wf-net-a', money(arb.a.netAnnual));
      setTxt('arb-wf-name-b', lblB);
      setTxt('arb-wf-net-b', money(arb.b.netAnnual));
      renderWaterfallSVG(document.getElementById('arb-wf-svg-a'), arb.a);
      renderWaterfallSVG(document.getElementById('arb-wf-svg-b'), arb.b);

      // 10-Year Compounding Curve SVG
      renderArbitrageChart(document.getElementById('arb-chart-svg'), document.getElementById('arb-chart-readout'), arb);

      // Side-by-side ledger table
      setTxt('arb-col-a', lblA);
      setTxt('arb-col-b', lblB);
      const arbRowLoc = document.getElementById('arb-row-local');
      if (arbRowLoc) arbRowLoc.style.display = (arb.a.localTax > 0.5 || arb.b.localTax > 0.5) ? '' : 'none';
      const arbRowSdi = document.getElementById('arb-row-sdi');
      if (arbRowSdi) arbRowSdi.style.display = (arb.a.sdiTax > 0.5 || arb.b.sdiTax > 0.5) ? '' : 'none';

      const fillPair = function (idPrefix, va, vb, fmtFn) {
        const f = fmtFn || function (x) { return money(x); };
        setTxt(idPrefix + '-a', f(va));
        setTxt(idPrefix + '-b', f(vb));
        const d = vb - va;
        const dEl = document.getElementById(idPrefix + '-d');
        if (dEl) {
          dEl.textContent = (d > 0.0005 ? '+' : '') + (fmtFn ? fmtFn(d) : money(d));
        }
      };
      fillPair('arb-fed', arb.a.fedTax, arb.b.fedTax);
      fillPair('arb-st', arb.a.stateTax, arb.b.stateTax);
      fillPair('arb-loc', arb.a.localTax, arb.b.localTax);
      fillPair('arb-sdi', arb.a.sdiTax, arb.b.sdiTax);
      fillPair('arb-fica', arb.a.ficaTax, arb.b.ficaTax);
      fillPair('arb-eff', arb.a.effTotalRate, arb.b.effTotalRate, function (v) { return pct(v); });
      fillPair('arb-mo', arb.a.netMonthly, arb.b.netMonthly);
      fillPair('arb-net', arb.a.netAnnual, arb.b.netAnnual);
    }

    function renderCreatorStudio() {
      const cr = calculateCreator(state);
      lastCreatorRes = cr;

      const setTxt = function (id, txt) { const e = document.getElementById(id); if (e) e.textContent = txt; };
      animateNumber(document.getElementById('cr-out-monthly'), cr.monthlyRev, function (v) { return money(v); });
      animateNumber(document.getElementById('cr-out-annual'), cr.annualRunRate, function (v) { return money(v); });
      animateNumber(document.getElementById('cr-out-12mo'), cr.projected12MoTotal, function (v) { return money(v); });
      animateNumber(document.getElementById('cr-out-rpm'), cr.effectiveRpm, function (v) { return money(v, 2); });

      setTxt('cr-out-per100k', money(cr.per100k) + ' per 100k views');
      setTxt('cr-out-per1m', money(cr.per1m) + ' / 1M views');
      setTxt('cr-geo-note', cr.geoMult.toFixed(2) + '× geo weight');
      setTxt('cr-model-rpm-hint', 'Model RPM: ' + money(cr.modelRpm, 2));

      // Creator After-Tax Estimate using active US State engine
      const taxEst = calculateSalary({
        gross: cr.annualRunRate,
        state: state.state,
        filing: state.filing,
        k401Pct: 0,
        pretaxHealth: 0
      });
      setTxt('cr-after-tax', money(taxEst.netAnnual) + '/yr');
      setTxt('cr-after-tax-sub', 'Est. net in ' + taxEst.stateName + ' (' + pct(taxEst.effTotalRate) + ' W-2 equiv. tax)');

      // Interactive 12-Month SVG Earnings Curve
      renderCreatorChart(document.getElementById('cr-chart-svg'), document.getElementById('cr-chart-readout'), cr);

      // Platform Benchmark Matrix
      const benchWrap = document.getElementById('cr-bench-list');
      if (benchWrap) {
        const sorted = cr.benchmarks.slice().sort(function (a, b) { return b.monthly - a.monthly; });
        const maxM = Math.max(1, sorted[0].monthly);
        benchWrap.innerHTML = sorted.map(function (b) {
          const w = Math.max(3, (b.monthly / maxM) * 100);
          return '<div class="bench-row' + (b.key === cr.platKey ? ' active' : '') + '">'
            + '<span class="bench-name">' + b.name + ' <span class="mono" style="font-size:11px;color:var(--ink-muted);">(' + money(b.rpm, 2) + ')</span></span>'
            + '<span class="bench-bar-bg"><span class="bench-bar-fill" style="width:' + w.toFixed(1) + '%"></span></span>'
            + '<span class="bench-val">' + money(b.monthly) + '/mo</span>'
            + '</div>';
        }).join('');
      }
    }

    function recalcAll() {
      renderSalaryStudio();
      renderArbitrageStudio();
      renderCreatorStudio();
    }

    syncControlValues();
    setMode(state.mode);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initTheme();
    initCommandPalette();
    initStudio();
  });
})();
