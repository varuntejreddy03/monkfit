const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, HeadingLevel, BorderStyle,
  WidthType, ShadingType, VerticalAlign, PageNumber, PageBreak
} = require("docx");

// ---------- helpers ----------
const inr = (n) => "\u20B9" + n.toLocaleString("en-IN");
const navy = "1B3A5C";
const gold = "FCE8B2";
const lightGrey = "F4F6F8";
const border = { style: BorderStyle.SINGLE, size: 1, color: "B7C0C9" };
const borders = { top: border, bottom: border, left: border, right: border };
const cellMargins = { top: 80, bottom: 80, left: 130, right: 130 };

function run(text, opts = {}) {
  return new TextRun({ text, font: "Arial", ...opts });
}

function divider() {
  return new Paragraph({
    spacing: { before: 80, after: 200 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: navy, space: 4 } },
    children: [],
  });
}

function bullets(items) {
  return items.map(
    (t) =>
      new Paragraph({
        numbering: { reference: "bullets", level: 0 },
        spacing: { after: 90 },
        children: [run(t, { size: 20 })],
      })
  );
}

function makeCell(val, width, shadingColor) {
  const v = typeof val === "object" && val !== null && !Array.isArray(val) ? val : { text: String(val) };
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: shadingColor ? { fill: shadingColor, type: ShadingType.CLEAR } : undefined,
    margins: cellMargins,
    borders,
    verticalAlign: VerticalAlign.CENTER,
    children: [
      new Paragraph({
        alignment: v.align || AlignmentType.LEFT,
        children: [run(v.text, { bold: v.bold || false, color: v.color, size: v.size || 19 })],
      }),
    ],
  });
}

function makeMultiParaCell(paras, width, shadingColor) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    shading: shadingColor ? { fill: shadingColor, type: ShadingType.CLEAR } : undefined,
    margins: cellMargins,
    borders,
    verticalAlign: VerticalAlign.CENTER,
    children: paras.map(
      (pr) =>
        new Paragraph({
          spacing: { after: 40 },
          children: [run(pr.text, { bold: pr.bold || false, size: pr.size || 19, color: pr.color })],
        })
    ),
  });
}

function headerRowFn(headers, widths) {
  return new TableRow({
    tableHeader: true,
    children: headers.map((h, i) => makeCell({ text: h, bold: true, color: "FFFFFF" }, widths[i], navy)),
  });
}

function dataRowFn(vals, widths, shadingColor) {
  return new TableRow({ children: vals.map((v, i) => makeCell(v, widths[i], shadingColor)) });
}

function totalRowFn(label, amount, widths) {
  const labelWidth = widths.slice(0, widths.length - 1).reduce((a, b) => a + b, 0);
  return new TableRow({
    children: [
      new TableCell({
        width: { size: labelWidth, type: WidthType.DXA },
        columnSpan: widths.length - 1,
        shading: { fill: gold, type: ShadingType.CLEAR },
        margins: cellMargins,
        borders,
        verticalAlign: VerticalAlign.CENTER,
        children: [
          new Paragraph({ alignment: AlignmentType.RIGHT, children: [run(label, { bold: true, size: 20 })] }),
        ],
      }),
      new TableCell({
        width: { size: widths[widths.length - 1], type: WidthType.DXA },
        shading: { fill: gold, type: ShadingType.CLEAR },
        margins: cellMargins,
        borders,
        verticalAlign: VerticalAlign.CENTER,
        children: [
          new Paragraph({ alignment: AlignmentType.RIGHT, children: [run(amount, { bold: true, size: 20 })] }),
        ],
      }),
    ],
  });
}

function buildTable(headers, widths, rows) {
  return new Table({
    width: { size: widths.reduce((a, b) => a + b, 0), type: WidthType.DXA },
    columnWidths: widths,
    rows: [headerRowFn(headers, widths), ...rows],
  });
}

function h1(text, opts = {}) {
  return new Paragraph({ heading: HeadingLevel.HEADING_1, pageBreakBefore: !!opts.pageBreakBefore, children: [run(text)] });
}
function h2(text) {
  return new Paragraph({ heading: HeadingLevel.HEADING_2, children: [run(text)] });
}

// ---------- column widths (content width 9360 DXA, US Letter, 1in margins) ----------
const W_SCOPE    = [2300, 7060];
const W_COST     = [4300, 2700, 2360];
const W_PAY      = [2000, 4860, 2500];
const W_2COL     = [6360, 3000];
const W_APPSCOPE = [7360, 2000];
const W_SUMMARY  = [2200, 4660, 2500];

// ================= CONTENT =================
const children = [];

// ---- Title block ----
children.push(
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 80 },
    children: [run("CUSTOM MEDICAL E-COMMERCE PLATFORM", { bold: true, size: 36, color: navy })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 40 },
    children: [run("& Mobile Application Suite (Android + iOS)", { bold: true, size: 26, color: navy })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 240 },
    children: [run("Project Proposal & Commercial Quotation", { italics: true, size: 22, color: "555555" })],
  }),
  divider()
);

const metaRows = [
  ["Date of Issue",          "20 June 2026"],
  ["Prepared For",           "[Client / Company Name]"],
  ["Prepared By",            "[Your Name / Business Name]"],
  ["Contact",                "[Email / Phone]"],
  ["Product Catalog",        "1,500 \u2013 1,600 SKUs"],
  ["Architecture",           "Custom Full-Stack (Built from Scratch)"],
  ["Recommended Engagement", "Web Platform + Android App (iOS available as add-on post-launch)"],
];
children.push(
  new Table({
    width: { size: 9360, type: WidthType.DXA },
    columnWidths: [2500, 6860],
    rows: metaRows.map((r) =>
      new TableRow({
        children: [
          makeCell({ text: r[0], bold: true }, 2500, lightGrey),
          makeCell({ text: r[1] }, 6860),
        ],
      })
    ),
  })
);

children.push(
  new Paragraph({
    spacing: { before: 240, after: 200 },
    children: [
      run(
        "This proposal outlines the complete scope, technical approach, and investment required to design, build, and deploy a fully custom medical e-commerce platform together with a native Android application \u2014 our recommended starting point. iOS is available as a standalone add-on once the core platform is live and stable. All server hosting and maintenance costs are billed monthly with no annual lock-in. Pricing reflects a bespoke development engagement \u2014 not a templated or off-the-shelf build.",
        { size: 20 }
      ),
    ],
  })
);

// ---- Investment Summary ----
children.push(h2("Investment Summary"));
children.push(
  buildTable(
    ["Package", "Includes", "Investment (INR)"],
    W_SUMMARY,
    [
      dataRowFn(
        ["Web Platform Only", "Full e-commerce platform, admin panel, prescription pipeline", { text: inr(94000), align: AlignmentType.RIGHT }],
        W_SUMMARY
      ),
      dataRowFn(
        [
          { text: "Web + Android App \u2014 RECOMMENDED \u2605", bold: true },
          "Web Platform + native Android application",
          { text: inr(274000), align: AlignmentType.RIGHT, bold: true },
        ],
        W_SUMMARY,
        gold
      ),
      dataRowFn(
        ["iOS App (Add-on \u2014 Post-Launch)", "Commission independently after Web + Android goes live", { text: inr(67000), align: AlignmentType.RIGHT }],
        W_SUMMARY
      ),
    ]
  )
);
children.push(
  new Paragraph({
    spacing: { before: 160, after: 0 },
    children: [
      run(
        "Web + Android is the recommended starting point. iOS can be added as a standalone add-on at any stage after the core platform is live. Monthly running costs (server + maintenance) are billed separately \u2014 see Section 1.5. Development fees above are one-time only.",
        { italics: true, size: 19, color: "555555" }
      ),
    ],
  })
);

// ============ SECTION 1: WEB PLATFORM ============
children.push(h1("1. Web Platform", { pageBreakBefore: true }));

children.push(h2("1.1 Scope of Work"));
const scopeData = [
  ["Custom Architecture",   "Fully tailored frontend and backend, built from scratch. No rigid templates \u2014 optimized for speed, security, and long-term scalability."],
  ["Prescription Upload",   "Secure customer workflow to upload prescriptions (PDF/PNG/JPEG) during checkout, with an admin-side pharmacist verification interface to approve or reject orders before fulfillment."],
  ["High-Capacity Database","Relational database with advanced indexing, server-side pagination, and multi-tier filtering (category, subcategory, brand, formula) to handle 1,500+ products without lag."],
  ["Admin Control Panel",   "Dedicated management portal to verify prescriptions, monitor live inventory, manage stock, update product details, and track order fulfillment."],
  ["Bulk Import Engine",    "Custom CSV/Excel bulk upload utility to populate or update all 1,500+ products simultaneously via a single spreadsheet."],
  ["Ordering & Checkout",   "Secure onboarding, session-based cart, prescription-to-order mapping, order history, and automated invoice generation."],
  ["Cloud & Security",      "VPS setup, end-to-end SSL, automated database backup routines, and basic SEO mapping."],
];
children.push(
  buildTable(
    ["Module", "Description"],
    W_SCOPE,
    scopeData.map((r) => dataRowFn([{ text: r[0], bold: true }, r[1]], W_SCOPE))
  )
);

children.push(h2("1.2 Cost Breakdown \u2014 One-Time Development Fee"));
const costData = [
  ["Custom Architecture, Frontend & UI Design",                          "One-Time",  15000],
  ["Backend Engineering, Prescription Pipeline & Inventory Core",        "One-Time",  40000],
  ["Deployment, Server Configuration & CI/CD Setup",                     "One-Time",   8000],
  ["Priority Support \u2014 First 3 Months Post-Launch *",               "Included",     0],
  ["Live Delivery Tracking System Integration (third-party provider)",    "One-Time",  10000],
  ["Payment Gateway Integration (Razorpay / PayU / Stripe)",             "One-Time",   6000],
  ["Automated WhatsApp, SMS & Email Notifications",                       "One-Time",  10000],
  ["GST Billing & Invoicing Software Integration",                        "One-Time",   5000],
];
const costRows = costData.map((r) =>
  dataRowFn(
    [r[0], r[1], { text: r[2] === 0 ? "Included" : inr(r[2]), align: AlignmentType.RIGHT }],
    W_COST
  )
);
costRows.push(totalRowFn("TOTAL ONE-TIME DEVELOPMENT FEE \u2014 WEB PLATFORM", inr(94000), W_COST));
children.push(buildTable(["Service", "Type", "Amount (INR)"], W_COST, costRows));
children.push(
  new Paragraph({
    spacing: { before: 120, after: 0 },
    children: [
      run(
        "* Priority support covers critical bug fixes and security patches for the first 3 months post-launch. VPS hosting is NOT included in the one-time fee \u2014 it is part of the monthly plan (Section 1.5) and begins from the date of deployment.",
        { italics: true, size: 18, color: "666666" }
      ),
    ],
  })
);

children.push(h2("1.3 Payment Terms"));
children.push(
  buildTable(
    ["Milestone", "Trigger", "Amount (INR)"],
    W_PAY,
    [
      dataRowFn(["Advance \u2014 40%", "On formal sign-off and project kickoff",                         { text: inr(37600), align: AlignmentType.RIGHT }], W_PAY),
      dataRowFn(["Mid \u2014 30%",     "On delivery of working frontend + admin panel",                  { text: inr(28200), align: AlignmentType.RIGHT }], W_PAY),
      dataRowFn(["Final \u2014 30%",   "On full deployment, testing sign-off, and source code handover", { text: inr(28200), align: AlignmentType.RIGHT }], W_PAY),
    ]
  )
);

children.push(h2("1.4 Project Deliverables"));
children.push(
  ...bullets([
    "Complete Source Code \u2014 fully documented, production-ready, handed over on completion.",
    "Admin Panel Access \u2014 full credentials and control rights, including the Prescription Verification Portal.",
    "Database Setup \u2014 fully configured and optimized relational database schema.",
    "Server Deployment \u2014 live deployment on a high-performance cloud VPS.",
    "Domain Configuration \u2014 pointing, routing, and configuration of the primary .com domain.",
    "SSL Installation \u2014 active end-to-end SSL security certificates.",
    "Basic Documentation \u2014 user guide for managing products, bulk CSV uploads, and prescription order processing.",
  ])
);

// ---- 1.5 MONTHLY RUNNING COSTS (replaces Annual Renewal) ----
children.push(h2("1.5 Monthly Running Costs (Post-Deployment)"));
children.push(
  new Paragraph({
    spacing: { after: 120 },
    children: [
      run(
        "All operational costs are billed monthly from the date of deployment. There is no annual lock-in or upfront hosting payment. Server hosting is bundled within the monthly plan and is not billed as a separate line item.",
        { size: 19 }
      ),
    ],
  })
);
children.push(
  buildTable(
    ["Service", "Monthly Cost (INR)"],
    W_2COL,
    [
      dataRowFn(
        ["VPS Server & Hosting (bundled in monthly plan \u2014 not billed separately)", { text: "\u20B91,000 \u2013 \u20B91,500", align: AlignmentType.RIGHT }],
        W_2COL
      ),
      dataRowFn(
        ["Domain & SSL (amortised monthly)", { text: "\u20B9150", align: AlignmentType.RIGHT }],
        W_2COL
      ),
      dataRowFn(
        ["Website Maintenance \u2014 bug fixes, content updates, security patches", { text: "\u20B91,500 \u2013 \u20B92,500", align: AlignmentType.RIGHT }],
        W_2COL
      ),
      dataRowFn(
        ["Android App Maintenance \u2014 OS compatibility, crash fixes, update releases", { text: "\u20B92,000 \u2013 \u20B93,000", align: AlignmentType.RIGHT }],
        W_2COL
      ),
      totalRowFn(
        "Estimated Monthly \u2014 Web Only (Server + Domain + Maintenance)",
        "\u20B92,650 \u2013 \u20B94,150",
        W_2COL
      ),
      totalRowFn(
        "Estimated Monthly \u2014 Web + Android \u2605 Recommended",
        "\u20B94,650 \u2013 \u20B97,150",
        W_2COL
      ),
    ]
  )
);
children.push(
  new Paragraph({
    spacing: { before: 120, after: 0 },
    children: [
      run(
        "Maintenance is optional but strongly recommended. Monthly charges begin from the first full month after deployment. iOS app maintenance (\u20B92,000\u2013\u20B93,000/month) is added only if the iOS add-on is later commissioned.",
        { italics: true, size: 18, color: "666666" }
      ),
    ],
  })
);

children.push(h2("1.6 Optional Add-on Modules"));
children.push(
  new Paragraph({
    spacing: { after: 120 },
    children: [
      run(
        "Decoupled from the core package and quoted separately. Note: delivery tracking, WhatsApp/SMS/Email notifications, and GST billing are already included in the core Web Platform package above and are not billed again here.",
        { size: 19 }
      ),
    ],
  })
);
children.push(
  buildTable(
    ["Add-on Module", "Cost (INR)"],
    W_2COL,
    [
      dataRowFn(["Multi-Branch Inventory Synchronization",                                                                  { text: inr(5000),  align: AlignmentType.RIGHT }], W_2COL),
      dataRowFn(["Upgrade: Fully Custom In-House Delivery Tracking (replaces the included third-party integration)",        { text: inr(15000), align: AlignmentType.RIGHT }], W_2COL),
    ]
  )
);

children.push(h2("1.7 Development Terms"));
children.push(
  ...bullets([
    "Product data entry for 1,500+ items is handled via the built-in Bulk CSV Import tool. The platform is handed over fully tested with sample data; final product data compilation is the client\u2019s responsibility, using the supplied spreadsheet template.",
    "Project timeline to be defined upon formal requirement sign-off.",
    "Quotation validity: 30 days from date of issue.",
  ])
);

// ============ SECTION 2: ANDROID ============
children.push(h1("2. Android Application \u2014 React Native", { pageBreakBefore: true }));

function appScopeRows(data) {
  return data.map((r) =>
    new TableRow({
      children: [
        makeMultiParaCell(
          [
            { text: r[0], bold: true, size: 19 },
            { text: r[1], size: 18, color: "444444" },
          ],
          W_APPSCOPE[0]
        ),
        makeCell({ text: r[2], align: AlignmentType.RIGHT, bold: true }, W_APPSCOPE[1]),
      ],
    })
  );
}

const androidData = [
  ["Application Architecture, UI/UX Design & Navigation System",         "Custom structural foundation from scratch \u2014 React Navigation (Stack/Tab routing), cross-device responsive layout grids, and global theme styling hooks (StyleSheet.create).",                                                                                          inr(20000)],
  ["Mobile Frontend Development (Auth, Catalog, Search, Cart, Checkout)","Full custom frontend: optimized FlatList layouts with lazy loading for the catalog, live-querying search, global Context state for the cart, multi-step checkout forms.",                                                                                                  inr(45000)],
  ["Prescription Upload Module Integration",                              "Native device hardware access via permission handlers, camera/gallery UI, image compression, multipart data stream formatting.",                                                                                                                                            inr(10000)],
  ["Backend API Integration & State Management",                          "Integration with the web codebase via Axios/Fetch, global state management (Zustand/Redux Toolkit), secure session tokens (react-native-keychain), clean handling of network drops.",                                                                                      inr(30000)],
  ["Order Tracking & Delivery Partner Integration",                       "Dynamic client-side tracking UI, interval status polling, webhook updates synced from logistics endpoints.",                                                                                                                                                               inr(15000)],
  ["Push Notifications (Firebase)",                                       "Native app manifest configuration, platform-level notification listeners, FCM device token registration.",                                                                                                                                                                 inr(10000)],
  ["WhatsApp, SMS & Email Notification Integration",                      "Transaction-based notification calls mapped to the active web backend communication engine.",                                                                                                                                                                             inr(10000)],
  ["Payment Gateway Integration (Razorpay / PayU / Stripe)",             "Native mobile SDK linking, secure transaction listeners, payment status callbacks, webhook confirmation verification.",                                                                                                                                                     inr(10000)],
  ["APK Generation, Testing & Optimization",                              "Performance profiling across device form factors, build size optimization (ProGuard/Hermes), release-ready builds.",                                                                                                                                                       inr(15000)],
  ["Play Store Deployment Assistance",                                    "Production asset bundling (.aab), signing keystore configuration, Play Console testing tracks, production release submission.",                                                                                                                                             inr(15000)],
  ["Priority Technical Support",                                          "6 months included \u2014 platform version compatibility updates and critical runtime bug fixes.",                                                                                                                                                                          "Included"],
];
const androidRows = appScopeRows(androidData);
androidRows.push(totalRowFn("TOTAL CUSTOM INVESTMENT \u2014 ANDROID", inr(180000), W_APPSCOPE));
children.push(buildTable(["Service Scope & Technical Implementation", "Rate (INR)"], W_APPSCOPE, androidRows));

children.push(h2("2.1 Payment Terms"));
children.push(
  buildTable(
    ["Milestone", "Trigger", "Amount (INR)"],
    W_PAY,
    [
      dataRowFn(["Advance \u2014 40%", "On formal sign-off and project kickoff",                                             { text: inr(72000), align: AlignmentType.RIGHT }], W_PAY),
      dataRowFn(["Mid \u2014 30%",     "On delivery of working UI screens and core module integration",                      { text: inr(54000), align: AlignmentType.RIGHT }], W_PAY),
      dataRowFn(["Final \u2014 30%",   "On Play Store submission, testing sign-off, and source code handover",               { text: inr(54000), align: AlignmentType.RIGHT }], W_PAY),
    ]
  )
);

// ============ SECTION 3: iOS (OPTIONAL ADD-ON) ============
children.push(h1("3. Optional Add-on \u2014 iOS Application (React Native)", { pageBreakBefore: true }));

children.push(
  new Paragraph({
    spacing: { before: 80, after: 160 },
    children: [
      run(
        "iOS is a standalone add-on, designed to be commissioned after the Web + Android platform is live and stable. The React Native codebase built for Android is significantly reused, reducing both build time and cost. There is no obligation to commission iOS upfront \u2014 it can be contracted as a separate project at any stage.",
        { size: 20 }
      ),
    ],
  })
);

children.push(
  new Paragraph({
    spacing: { before: 80, after: 120 },
    children: [run("\u26A0  Client Prerequisites \u2014 Required for iOS Development", { bold: true, size: 21, color: navy })],
  })
);
children.push(
  ...bullets([
    "Apple Developer Program membership \u2014 \u20B98,300/year (USD $99) \u2014 required for App Store submission and TestFlight distribution.",
    "macOS machine access \u2014 Xcode (Apple\u2019s build toolchain) runs exclusively on macOS. If the client does not have a Mac, cloud macOS build services (e.g. MacStadium, Expo EAS) will incur additional monthly costs.",
    "App Store review process \u2014 Apple\u2019s review timeline is typically 1\u20133 business days, subject to change.",
  ])
);

const iosData = [
  ["Application Architecture, UI/UX Design & Navigation System",          "Custom structural foundation for iOS \u2014 React Navigation with iOS-specific stack transitions, SafeAreaView integration, platform-adaptive styling.",                                   inr(15000)],
  ["Mobile Frontend Development (Auth, Catalog, Search, Cart, Checkout)", "iOS-tuned FlatList scroll physics, live search, global Context cart state, checkout with iOS keyboard-avoidance handling.",                                                              "Included\n(Android code reused)"],
  ["Prescription Upload Module Integration",                               "iOS-specific camera/photo library access (NSCameraUsageDescription, NSPhotoLibraryUsageDescription), compression, multipart upload streams.",                                             inr(7000)],
  ["Backend API Integration & State Management",                           "Integration with existing backend, global state management, secure iOS keychain token storage, clean network error handling.",                                                             "Included\n(Android code reused)"],
  ["Order Tracking & Delivery Partner Integration",                        "Dynamic iOS tracking UI, interval polling, webhook integration.",                                                                                                                          "Included\n(Android code reused)"],
  ["Push Notifications (APNs + Firebase)",                                 "APNs certificate configuration, iOS entitlements in Xcode, FCM bridging, device token registration, background notification handling.",                                                   inr(10000)],
  ["WhatsApp, SMS & Email Notification Integration",                       "Mapped to the same web backend as Android \u2014 no additional backend cost.",                                                                                                            "No charge"],
  ["Payment Gateway Integration (Razorpay / PayU / Stripe)",              "iOS-specific SDK linking, App Transport Security configuration, transaction listeners, webhook confirmation.",                                                                             inr(10000)],
  ["IPA Build, Device Testing & Optimization",                             "Performance profiling on iPhone/iPad (iOS 14+), Hermes optimization, memory leak testing, TestFlight-ready builds.",                                                                      inr(10000)],
  ["App Store Deployment Assistance",                                      "App Store Connect setup, metadata configuration, provisioning profiles, production release submission.",                                                                                   inr(15000)],
  ["Priority Technical Support",                                           "6 months included \u2014 iOS version compatibility, critical bug fixes, App Store policy compliance adjustments.",                                                                        "Included"],
];
const iosRows = appScopeRows(iosData);
iosRows.push(totalRowFn("TOTAL CUSTOM INVESTMENT \u2014 iOS ADD-ON", inr(67000), W_APPSCOPE));
children.push(buildTable(["Service Scope & Technical Implementation", "Rate (INR)"], W_APPSCOPE, iosRows));

children.push(h2("3.1 Payment Terms"));
children.push(
  buildTable(
    ["Milestone", "Trigger", "Amount (INR)"],
    W_PAY,
    [
      dataRowFn(["Advance \u2014 40%", "On formal sign-off and iOS project kickoff",                                          { text: inr(26800), align: AlignmentType.RIGHT }], W_PAY),
      dataRowFn(["Mid \u2014 30%",     "On delivery of working UI screens and core module integration (TestFlight build)",    { text: inr(20100), align: AlignmentType.RIGHT }], W_PAY),
      dataRowFn(["Final \u2014 30%",   "On App Store approval, testing sign-off, and source code handover",                   { text: inr(20100), align: AlignmentType.RIGHT }], W_PAY),
    ]
  )
);

// ============ SECTION 4: BUNDLE + TOTAL ============
children.push(h1("4. Bundle Offer \u2014 Android + iOS", { pageBreakBefore: true }));
children.push(
  buildTable(
    ["Item", "Amount (INR)"],
    W_2COL,
    [
      dataRowFn(["Android App (standalone)",         { text: inr(180000), align: AlignmentType.RIGHT }], W_2COL),
      dataRowFn(["iOS App (standalone)",             { text: inr(67000),  align: AlignmentType.RIGHT }], W_2COL),
      dataRowFn(["Combined if ordered separately",   { text: inr(247000), align: AlignmentType.RIGHT }], W_2COL),
      totalRowFn("Bundle Price \u2014 Android + iOS Together", inr(210000), W_2COL),
    ]
  )
);
children.push(
  new Paragraph({
    spacing: { before: 120, after: 0 },
    children: [
      run(
        "Bundle saving: \u20B937,000. The shared React Native codebase significantly reduces duplication; platform-specific work (APNs, Xcode, Play Store, etc.) is handled independently per platform. If iOS is commissioned after Android is live, the bundle discount still applies when both are active.",
        { italics: true, size: 19, color: "555555" }
      ),
    ],
  })
);

children.push(h2("4.1 Total Project Investment Summary"));
children.push(
  buildTable(
    ["Package", "Includes", "Investment (INR)"],
    W_SUMMARY,
    [
      dataRowFn(
        ["Web Platform Only", "Section 1", { text: inr(94000), align: AlignmentType.RIGHT }],
        W_SUMMARY
      ),
      dataRowFn(
        [
          { text: "Web + Android App \u2014 RECOMMENDED \u2605", bold: true },
          "Section 1 + Section 2",
          { text: inr(274000), align: AlignmentType.RIGHT, bold: true },
        ],
        W_SUMMARY,
        gold
      ),
      dataRowFn(
        ["iOS Add-on (Post-Launch)", "Section 3 \u2014 commission independently after launch", { text: inr(67000), align: AlignmentType.RIGHT }],
        W_SUMMARY
      ),
      totalRowFn("Full Suite \u2014 Web + Android + iOS (Bundle Applied)", inr(304000), W_SUMMARY),
    ]
  )
);
children.push(
  new Paragraph({
    spacing: { before: 120, after: 0 },
    children: [
      run(
        "Full suite total: Web (\u20B994,000) + Android & iOS Bundle (\u20B92,10,000) = \u20B93,04,000. Monthly running costs (server + maintenance) are billed separately as per Section 1.5 and begin from the month of deployment.",
        { italics: true, size: 19, color: "555555" }
      ),
    ],
  })
);

// ============ SECTION 5: TERMS + ACCEPTANCE ============
children.push(h1("5. General Terms", { pageBreakBefore: true }));
children.push(
  ...bullets([
    "Quotation validity: 30 days from date of issue (20 June 2026).",
    "All development fees are one-time amounts and are exclusive of applicable taxes unless stated otherwise.",
    "Monthly running costs (server hosting, domain, maintenance) are not included in the one-time development fee and begin from the month of deployment.",
    "Timelines for each module are confirmed upon formal sign-off of that module.",
    "Scope changes outside the modules listed above will be quoted separately before work begins.",
    "iOS can be commissioned as a standalone project at any stage after the Web + Android platform is live. The bundle discount applies when both app platforms are contracted.",
  ])
);

children.push(
  new Paragraph({ heading: HeadingLevel.HEADING_2, children: [run("Client Acceptance")] })
);
children.push(
  new Paragraph({
    spacing: { before: 200, after: 320 },
    children: [run("By signing below, the client confirms acceptance of the scope, pricing, and payment terms outlined in this proposal.", { size: 20 })],
  })
);

function signatureBlock(label) {
  return [
    new Paragraph({ spacing: { before: 200, after: 160 }, children: [run(label, { bold: true, size: 21, color: navy })] }),
    new Paragraph({ spacing: { after: 140 }, children: [run("Signature: ____________________________", { size: 20 })] }),
    new Paragraph({ spacing: { after: 140 }, children: [run("Name: ____________________________",      { size: 20 })] }),
    new Paragraph({ spacing: { after: 140 }, children: [run("Date: ____________________________",      { size: 20 })] }),
  ];
}
children.push(...signatureBlock("For the Client"));
children.push(...signatureBlock("For the Service Provider"));

// ================= DOCUMENT =================
const doc = new Document({
  styles: {
    default: { document: { run: { font: "Arial", size: 20 } } },
    paragraphStyles: [
      {
        id: "Heading1", name: "Heading 1", basedOn: "Normal", next: "Normal", quickFormat: true,
        run:       { size: 30, bold: true, font: "Arial", color: navy },
        paragraph: { spacing: { before: 260, after: 180 }, outlineLevel: 0 },
      },
      {
        id: "Heading2", name: "Heading 2", basedOn: "Normal", next: "Normal", quickFormat: true,
        run:       { size: 24, bold: true, font: "Arial", color: navy },
        paragraph: { spacing: { before: 220, after: 140 }, outlineLevel: 1 },
      },
      {
        id: "Heading3", name: "Heading 3", basedOn: "Normal", next: "Normal", quickFormat: true,
        run:       { size: 21, bold: true, font: "Arial", color: "333333" },
        paragraph: { spacing: { before: 160, after: 100 }, outlineLevel: 2 },
      },
    ],
  },
  numbering: {
    config: [
      {
        reference: "bullets",
        levels: [{
          level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT,
          style: { paragraph: { indent: { left: 720, hanging: 360 } } },
        }],
      },
    ],
  },
  sections: [
    {
      properties: {
        page: {
          size:   { width: 12240, height: 15840 },
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 },
        },
      },
      headers: {
        default: new Header({
          children: [
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [run("Medical E-Commerce Platform \u2014 Commercial Proposal", { size: 16, color: "888888" })],
            }),
          ],
        }),
      },
      footers: {
        default: new Footer({
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                run("Confidential \u2014 Page ", { size: 16, color: "888888" }),
                new TextRun({ children: [PageNumber.CURRENT],     font: "Arial", size: 16, color: "888888" }),
                run(" of ",                      { size: 16, color: "888888" }),
                new TextRun({ children: [PageNumber.TOTAL_PAGES], font: "Arial", size: 16, color: "888888" }),
              ],
            }),
          ],
        }),
      },
      children,
    },
  ],
});

Packer.toBuffer(doc).then((buffer) => {
  fs.writeFileSync("./Medical_Ecommerce_Proposal_Quotatin.docx", buffer);
  console.log("done");
});