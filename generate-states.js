const fs = require('fs');
const path = require('path');

const states = [
  { name: "Alabama", abbr: "AL", resident: "$34.35", nonResident: "$101.00", slug: "alabama", agency: "Alabama Department of Conservation and Natural Resources", url: "https://www.outdooralabama.com", game: ["White-tailed Deer", "Wild Turkey", "Black Bear", "Waterfowl", "Feral Hog"], tip: "Alabama offers excellent deer hunting with both archery and gun seasons. The state's Wildlife Management Areas provide affordable public land access." },
  { name: "Alaska", abbr: "AK", resident: "$45.00", nonResident: "$160.00", slug: "alaska", agency: "Alaska Department of Fish and Game", url: "https://www.adfg.alaska.gov", game: ["Moose", "Caribou", "Brown Bear", "Dall Sheep", "Salmon"], tip: "Alaska requires non-residents to be accompanied by a licensed guide for big game hunting. Plan well in advance due to remote locations." },
  { name: "Arizona", abbr: "AZ", resident: "$37.00", nonResident: "$161.00", slug: "arizona", agency: "Arizona Game and Fish Department", url: "https://www.azgfd.com", game: ["Elk", "Mule Deer", "Javelina", "Turkey", "Bighorn Sheep"], tip: "Arizona's draw system favors applicants with more bonus points. Consider applying for less popular units to build points." },
  { name: "Arkansas", abbr: "AR", resident: "$10.50", nonResident: "$150.00", slug: "arkansas", agency: "Arkansas Game and Fish Commission", url: "https://www.agfc.com", game: ["White-tailed Deer", "Turkey", "Duck", "Feral Hog", "Black Bear"], tip: "Arkansas is one of the most affordable states for non-resident deer hunting. The Delta region produces trophy bucks." },
  { name: "California", abbr: "CA", resident: "$64.82", nonResident: "$178.20", slug: "california", agency: "California Department of Fish and Wildlife", url: "https://www.wildlife.ca.gov", game: ["Deer", "Black Bear", "Wild Pig", "Turkey", "Waterfowl"], tip: "California has the most expensive resident license in the nation. The preference point system makes drawing tags challenging." },
  { name: "Connecticut", abbr: "CT", resident: "$19.00", nonResident: "$75.00", slug: "connecticut", agency: "Connecticut Department of Energy and Environmental Protection", url: "https://portal.ct.gov/deep", game: ["White-tailed Deer", "Turkey", "Waterfowl", "Pheasant", "Black Bear"], tip: "Connecticut has the cheapest non-resident license in the Northeast. Good for bow hunting with extended seasons." },
  { name: "Delaware", abbr: "DE", resident: "$39.50", nonResident: "$119.50", slug: "delaware", agency: "Delaware Division of Fish and Wildlife", url: "https://dnrec.delaware.gov/fish-wildlife", game: ["White-tailed Deer", "Turkey", "Waterfowl", "Pheasant", "Squirrel"], tip: "Delaware's small size means less travel time between hunting spots. The state has generous deer seasons." },
  { name: "Florida", abbr: "FL", resident: "$17.00", nonResident: "$126.50", slug: "florida", agency: "Florida Fish and Wildlife Conservation Commission", url: "https://myfwc.com", game: ["White-tailed Deer", "Wild Turkey", "Wild Hog", "Waterfowl", "Black Bear"], tip: "Florida offers year-round hog hunting with no bag limit. The state's wildlife management areas are excellent for deer." },
  { name: "Georgia", abbr: "GA", resident: "$15.00", nonResident: "$160.00", slug: "georgia", agency: "Georgia Department of Natural Resources", url: "https://georgiawildlife.com", game: ["White-tailed Deer", "Wild Turkey", "Black Bear", "Waterfowl", "Feral Hog"], tip: "Georgia has one of the longest deer seasons in the Southeast. The northern mountains offer excellent bear hunting." },
  { name: "Hawaii", abbr: "HI", resident: "$10.00", nonResident: "$115.00", slug: "hawaii", agency: "Hawaii Department of Land and Natural Resources", url: "https://dlnr.hawaii.gov", game: ["Feral Pig", "Feral Goat", "Axis Deer", "Black-tailed Deer", "Turkey"], tip: "Hawaii offers unique hunting opportunities for invasive species. Some islands require special permits for access." },
  { name: "Idaho", abbr: "ID", resident: "$15.75", nonResident: "$208.00", slug: "idaho", agency: "Idaho Department of Fish and Game", url: "https://idfg.idaho.gov", game: ["Elk", "Whitetail Deer", "Mule Deer", "Black Bear", "Upland Birds"], tip: "Idaho's controlled hunt application deadline is typically in March. Apply early and consider less popular units for better draw odds." },
  { name: "Illinois", abbr: "IL", resident: "$12.50", nonResident: "$150.00", slug: "illinois", agency: "Illinois Department of Natural Resources", url: "https://www2.illinois.gov/dnr", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Pheasant", "Squirrel"], tip: "Illinois is known for trophy whitetail deer. The southern part of the state produces record-book bucks." },
  { name: "Indiana", abbr: "IN", resident: "$20.00", nonResident: "$120.00", slug: "indiana", agency: "Indiana Department of Natural Resources", url: "https://www.in.gov/dnr", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Squirrel", "Rabbit"], tip: "Indiana's deer hunting is excellent, especially in the agricultural regions. The state offers both gun and bow seasons." },
  { name: "Iowa", abbr: "IA", resident: "$22.00", nonResident: "$128.00", slug: "iowa", agency: "Iowa Department of Natural Resources", url: "https://www.iowadnr.gov", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Pheasant", "Squirrel"], tip: "Iowa is consistently ranked as one of the top states for trophy whitetail deer. Apply early for the draw." },
  { name: "Kansas", abbr: "KS", resident: "$27.50", nonResident: "$152.50", slug: "kansas", agency: "Kansas Department of Wildlife and Parks", url: "https://ksoutdoors.com", game: ["White-tailed Deer", "Mule Deer", "Turkey", "Pheasant", "Quail"], tip: "Kansas offers excellent pheasant hunting in the Flint Hills. The state's deer population is strong across most regions." },
  { name: "Kentucky", abbr: "KY", resident: "$28.54", nonResident: "$130.00", slug: "kentucky", agency: "Kentucky Department of Fish and Wildlife Resources", url: "https://fw.ky.gov", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Squirrel", "Rabbit"], tip: "Kentucky's youth hunting weekend is a great opportunity for families. The state has abundant public hunting land." },
  { name: "Louisiana", abbr: "LA", resident: "$20.00", nonResident: "$150.00", slug: "louisiana", agency: "Louisiana Department of Wildlife and Fisheries", url: "https://www.wlf.louisiana.gov", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Squirrel", "Alligator"], tip: "Louisiana offers unique alligator hunting seasons. The state's waterfowl hunting in the marshes is world-class." },
  { name: "Maine", abbr: "ME", resident: "$26.00", nonResident: "$115.00", slug: "maine", agency: "Maine Department of Inland Fisheries and Wildlife", url: "https://www.maine.gov/ifw", game: ["White-tailed Deer", "Moose", "Black Bear", "Turkey", "Waterfowl"], tip: "Maine's moose hunt is one of the most sought-after in the country. The lottery draw has long wait times." },
  { name: "Maryland", abbr: "MD", resident: "$35.00", nonResident: "$120.00", slug: "maryland", agency: "Maryland Department of Natural Resources", url: "https://dnr.maryland.gov", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Black Bear", "Pheasant"], tip: "Maryland's Chesapeake Bay region offers excellent waterfowl hunting. The state has generous deer bag limits." },
  { name: "Massachusetts", abbr: "MA", resident: "$40.00", nonResident: "$115.00", slug: "massachusetts", agency: "Massachusetts Division of Fisheries and Wildlife", url: "https://www.mass.gov/orgs/division-of-fisheries-wildlife", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Pheasant", "Black Bear"], tip: "Massachusetts has limited hunting land but good deer populations. Book private land access in advance." },
  { name: "Michigan", abbr: "MI", resident: "$15.00", nonResident: "$151.00", slug: "michigan", agency: "Michigan Department of Natural Resources", url: "https://www.michigan.gov/dnr", game: ["White-tailed Deer", "Black Bear", "Wild Turkey", "Waterfowl", "Elk"], tip: "Michigan's Upper Peninsula offers excellent bear and deer hunting. The state's elk herd is small but growing." },
  { name: "Minnesota", abbr: "MN", resident: "$24.00", nonResident: "$138.00", slug: "minnesota", agency: "Minnesota Department of Natural Resources", url: "https://www.dnr.state.mn.us", game: ["White-tailed Deer", "Moose", "Black Bear", "Wild Turkey", "Waterfowl"], tip: "Minnesota's moose hunt is by lottery only with very limited tags. The state's waterfowl hunting is excellent." },
  { name: "Mississippi", abbr: "MS", resident: "$36.00", nonResident: "$200.00", slug: "mississippi", agency: "Mississippi Department of Wildlife, Fisheries and Parks", url: "https://www.mdwfp.com", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Squirrel", "Rabbit"], tip: "Mississippi's deer hunting is improving rapidly. The Delta region produces large bucks with good management." },
  { name: "Missouri", abbr: "MO", resident: "$13.00", nonResident: "$127.00", slug: "missouri", agency: "Missouri Department of Conservation", url: "https://mdc.mo.gov", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Squirrel", "Rabbit"], tip: "Missouri is consistently one of the top states for deer harvest. The November gun season is the most popular." },
  { name: "Montana", abbr: "MT", resident: "$10.00", nonResident: "$350.00+", slug: "montana", agency: "Montana Fish, Wildlife & Parks", url: "https://fwp.mt.gov", game: ["Elk", "Whitetail Deer", "Mule Deer", "Antelope", "Black Bear"], tip: "Montana limits the number of non-resident big game tags available each year. Non-residents must enter a lottery draw for deer and elk tags." },
  { name: "Nebraska", abbr: "NE", resident: "$23.00", nonResident: "$133.00", slug: "nebraska", agency: "Nebraska Game and Parks Commission", url: "https://outdoornebraska.gov", game: ["White-tailed Deer", "Mule Deer", "Wild Turkey", "Waterfowl", "Pheasant"], tip: "Nebraska offers excellent deer hunting with a good balance of public and private land. The Sandhills region is famous for waterfowl." },
  { name: "Nevada", abbr: "NV", resident: "$38.00", nonResident: "$170.00", slug: "nevada", agency: "Nevada Department of Wildlife", url: "https://www.ndow.org", game: ["Mule Deer", "Elk", "Antelope", "Bighorn Sheep", "Mountain Lion"], tip: "Nevada's draw system is point-based. Building points takes time but improves your odds significantly." },
  { name: "New Hampshire", abbr: "NH", resident: "$32.00", nonResident: "$102.00", slug: "new-hampshire", agency: "New Hampshire Fish and Game Department", url: "https://www.wildlife.state.nh.us", game: ["White-tailed Deer", "Black Bear", "Wild Turkey", "Moose", "Waterfowl"], tip: "New Hampshire's moose hunt is by lottery with limited tags. The state's bear population is growing steadily." },
  { name: "New Jersey", abbr: "NJ", resident: "$27.50", nonResident: "$127.50", slug: "new-jersey", agency: "New Jersey Division of Fish and Wildlife", url: "https://www.nj.gov/dep/fgw", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Pheasant", "Black Bear"], tip: "New Jersey has a special urban deer program. The state's bow hunting season is extended for population control." },
  { name: "New Mexico", abbr: "NM", resident: "$25.00", nonResident: "$145.00", slug: "new-mexico", agency: "New Mexico Department of Game and Fish", url: "https://www.wildlife.state.nm.us", game: ["Elk", "Mule Deer", "Antelope", "Black Bear", "Turkey"], tip: "New Mexico offers excellent elk hunting with better draw odds than neighboring states. The Gila region is particularly productive." },
  { name: "New York", abbr: "NY", resident: "$22.00", nonResident: "$100.00", slug: "new-york", agency: "New York State Department of Environmental Conservation", url: "https://www.dec.ny.gov", game: ["White-tailed Deer", "Wild Turkey", "Black Bear", "Waterfowl", "Pheasant"], tip: "New York's Adirondack region offers excellent bear and deer hunting. The state has generous hunting seasons." },
  { name: "North Carolina", abbr: "NC", resident: "$30.00", nonResident: "$100.00", slug: "north-carolina", agency: "North Carolina Wildlife Resources Commission", url: "https://www.ncwildlife.org", game: ["White-tailed Deer", "Wild Turkey", "Black Bear", "Waterfowl", "Squirrel"], tip: "North Carolina's mountains offer excellent bear hunting. The coastal region is great for waterfowl." },
  { name: "North Dakota", abbr: "ND", resident: "$20.00", nonResident: "$145.00", slug: "north-dakota", agency: "North Dakota Game and Fish Department", url: "https://gf.nd.gov", game: ["White-tailed Deer", "Mule Deer", "Wild Turkey", "Waterfowl", "Pheasant"], tip: "North Dakota is one of the top states for waterfowl hunting. The state's deer population is strong in the eastern region." },
  { name: "Ohio", abbr: "OH", resident: "$19.00", nonResident: "$125.00", slug: "ohio", agency: "Ohio Department of Natural Resources", url: "https://ohiodnr.gov", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Squirrel", "Rabbit"], tip: "Ohio consistently ranks in the top 5 for Boone and Crockett whitetail entries. The agricultural regions produce trophy bucks." },
  { name: "Oklahoma", abbr: "OK", resident: "$25.00", nonResident: "$151.00", slug: "oklahoma", agency: "Oklahoma Department of Wildlife Conservation", url: "https://www.wildlifedepartment.com", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Quail", "Feral Hog"], tip: "Oklahoma offers year-round hog hunting. The state's deer hunting is improving with better management practices." },
  { name: "Oregon", abbr: "OR", resident: "$31.50", nonResident: "$139.50", slug: "oregon", agency: "Oregon Department of Fish and Wildlife", url: "https://www.dfw.state.or.us", game: ["Elk", "Mule Deer", "Black Bear", "Turkey", "Waterfowl"], tip: "Oregon's controlled hunt draw uses a preference point system. The eastern part of the state offers the best big game hunting." },
  { name: "Pennsylvania", abbr: "PA", resident: "$20.90", nonResident: "$101.90", slug: "pennsylvania", agency: "Pennsylvania Game Commission", url: "https://www.pgc.pa.gov", game: ["White-tailed Deer", "Wild Turkey", "Black Bear", "Elk", "Upland Birds"], tip: "Pennsylvania offers free junior hunting licenses for residents ages 12-16. This is one of the best programs for introducing young hunters to the sport." },
  { name: "Rhode Island", abbr: "RI", resident: "$24.00", nonResident: "$84.00", slug: "rhode-island", agency: "Rhode Island Department of Environmental Management", url: "https://www.dem.ri.gov", game: ["White-tailed Deer", "Wild Turkey", "Waterfowl", "Pheasant", "Quail"], tip: "Rhode Island has the second cheapest non-resident license in New England. The state has a strong urban deer management program." },
  { name: "South Carolina", abbr: "SC", resident: "$25.00", nonResident: "$100.00", slug: "south-carolina", agency: "South Carolina Department of Natural Resources", url: "https://dnr.sc.gov", game: ["White-tailed Deer", "Wild Turkey", "Black Bear", "Waterfowl", "Feral Hog"], tip: "South Carolina has one of the longest deer seasons in the country. The coastal region offers excellent waterfowl hunting." },
  { name: "South Dakota", abbr: "SD", resident: "$22.00", nonResident: "$127.00", slug: "south-dakota", agency: "South Dakota Game, Fish and Parks", url: "https://gfp.sd.gov", game: ["White-tailed Deer", "Mule Deer", "Wild Turkey", "Waterfowl", "Pheasant"], tip: "South Dakota is famous for pheasant hunting. The state's deer hunting is excellent in the Black Hills region." },
  { name: "Tennessee", abbr: "TN", resident: "$30.00", nonResident: "$100.00", slug: "tennessee", agency: "Tennessee Wildlife Resources Agency", url: "https://www.tn.gov/twra", game: ["White-tailed Deer", "Wild Turkey", "Black Bear", "Waterfowl", "Squirrel"], tip: "Tennessee offers affordable non-resident hunting. The state's youth hunting programs are among the best in the Southeast." },
  { name: "Texas", abbr: "TX", resident: "$25.00", nonResident: "$315.00", slug: "texas", agency: "Texas Parks and Wildlife Department", url: "https://tpwd.texas.gov", game: ["White-tailed Deer", "Feral Hog", "Turkey", "Dove", "Waterfowl"], tip: "Texas offers free hunting licenses for residents under 17 and seniors 65 and older. This makes it one of the most affordable states for families and older hunters." },
  { name: "Utah", abbr: "UT", resident: "$28.00", nonResident: "$130.00", slug: "utah", agency: "Utah Division of Wildlife Resources", url: "https://wildlife.utah.gov", game: ["Elk", "Mule Deer", "Antelope", "Black Bear", "Bighorn Sheep"], tip: "Utah's draw system uses preference points. The state's mule deer hunting is considered some of the best in the West." },
  { name: "Vermont", abbr: "VT", resident: "$28.00", nonResident: "$124.00", slug: "vermont", agency: "Vermont Fish and Wildlife Department", url: "https://vtfishandwildlife.com", game: ["White-tailed Deer", "Black Bear", "Wild Turkey", "Moose", "Waterfowl"], tip: "Vermont's moose hunt is by lottery with very limited tags. The state's deer hunting is excellent in the northern regions." },
  { name: "Virginia", abbr: "VA", resident: "$23.00", nonResident: "$111.00", slug: "virginia", agency: "Virginia Department of Wildlife Resources", url: "https://dwr.virginia.gov", game: ["White-tailed Deer", "Wild Turkey", "Black Bear", "Waterfowl", "Squirrel"], tip: "Virginia offers affordable non-resident hunting with excellent deer populations. The Blue Ridge Mountains provide great bear hunting." },
  { name: "Washington", abbr: "WA", resident: "$48.40", nonResident: "$207.60", slug: "washington", agency: "Washington Department of Fish and Wildlife", url: "https://wdfw.wa.gov", game: ["Elk", "Black-tailed Deer", "Black Bear", "Turkey", "Waterfowl"], tip: "Washington's draw system for elk and deer uses a point system. The eastern part of the state offers the best big game hunting." },
  { name: "West Virginia", abbr: "WV", resident: "$19.00", nonResident: "$109.00", slug: "west-virginia", agency: "West Virginia Division of Natural Resources", url: "https://wvdnr.gov", game: ["White-tailed Deer", "Wild Turkey", "Black Bear", "Waterfowl", "Squirrel"], tip: "West Virginia offers some of the most affordable non-resident hunting in the Appalachians. The state's deer population is strong." },
  { name: "Wisconsin", abbr: "WI", resident: "$24.00", nonResident: "$160.00", slug: "wisconsin", agency: "Wisconsin Department of Natural Resources", url: "https://dnr.wisconsin.gov", game: ["White-tailed Deer", "Wild Turkey", "Black Bear", "Waterfowl", "Ruffed Grouse"], tip: "Wisconsin's gun deer season is a state tradition. The northern forests offer excellent bear and grouse hunting." },
  { name: "Wyoming", abbr: "WY", resident: "$12.00", nonResident: "$202.00", slug: "wyoming", agency: "Wyoming Game and Fish Department", url: "https://wgfd.wyo.gov", game: ["Elk", "Mule Deer", "Antelope", "Black Bear", "Bighorn Sheep"], tip: "Wyoming offers some of the best big game hunting in the West. Non-resident tags are limited and sell out quickly." }
];

const template = (s) => `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${s.name} Hunting License 2026 - Costs, Requirements & How to Apply | Hunting License HQ</title>
    <meta name="description" content="Complete guide to ${s.name} hunting licenses for 2026. Resident from ${s.resident}, non-resident from ${s.nonResident}. Learn about hunter education, age requirements, and how to apply online.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root { --primary: #2d5016; --primary-light: #4a7c28; --primary-dark: #1a3009; --accent: #c8a951; --bg: #f8f6f0; --card: #ffffff; --text: #1a1a1a; --text-secondary: #6b7280; --border: #e5e1d8; --radius: 12px; }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Inter', -apple-system, sans-serif; background: var(--bg); color: var(--text); line-height: 1.6; }
        .container { max-width: 900px; margin: 0 auto; padding: 0 20px; }
        header { background: var(--primary-dark); color: white; padding: 16px 0; position: sticky; top: 0; z-index: 100; }
        .header-inner { display: flex; align-items: center; justify-content: space-between; }
        .logo { display: flex; align-items: center; gap: 10px; font-weight: 800; font-size: 20px; text-decoration: none; color: white; }
        .logo-icon { width: 36px; height: 36px; background: var(--accent); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 18px; }
        nav { display: flex; gap: 24px; }
        nav a { color: rgba(255,255,255,0.8); text-decoration: none; font-size: 14px; font-weight: 500; }
        nav a:hover { color: white; }
        .mobile-menu-btn { display: none; background: none; border: none; color: white; font-size: 24px; cursor: pointer; }
        .breadcrumb { padding: 16px 0; font-size: 13px; color: var(--text-secondary); }
        .breadcrumb a { color: var(--primary); text-decoration: none; }
        .breadcrumb a:hover { text-decoration: underline; }
        .page-header { margin-bottom: 32px; }
        .page-header h1 { font-size: 32px; font-weight: 800; margin-bottom: 8px; }
        .page-header .updated { font-size: 13px; color: var(--text-secondary); }
        .info-box { background: var(--card); border: 1px solid var(--border); border-radius: var(--radius); padding: 24px; margin-bottom: 24px; }
        .info-box h2 { font-size: 20px; font-weight: 700; margin-bottom: 16px; padding-bottom: 12px; border-bottom: 2px solid var(--primary); }
        .price-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
        .price-card { background: #f0f7e8; border-radius: 8px; padding: 16px; text-align: center; }
        .price-card.non-resident { background: #fef3c7; }
        .price-card .label { font-size: 12px; font-weight: 600; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; }
        .price-card .price { font-size: 28px; font-weight: 800; color: var(--primary); margin: 4px 0; }
        .price-card.non-resident .price { color: #92400e; }
        .price-card .note { font-size: 12px; color: var(--text-secondary); }
        .detail-table { width: 100%; border-collapse: collapse; font-size: 14px; }
        .detail-table td { padding: 10px 16px; border-bottom: 1px solid var(--border); }
        .detail-table td:first-child { font-weight: 600; color: var(--text-secondary); width: 40%; }
        .detail-table tr:last-child td { border-bottom: none; }
        .cta-button { display: inline-block; background: var(--primary); color: white; padding: 12px 24px; border-radius: 8px; font-weight: 600; text-decoration: none; font-size: 15px; margin-top: 16px; }
        .cta-button:hover { background: var(--primary-light); }
        .content-section { margin-bottom: 32px; }
        .content-section h2 { font-size: 22px; font-weight: 700; margin-bottom: 12px; }
        .content-section h3 { font-size: 18px; font-weight: 600; margin: 20px 0 8px; }
        .content-section p { margin-bottom: 12px; color: #374151; }
        .content-section ul, .content-section ol { margin: 12px 0 12px 24px; }
        .content-section li { margin-bottom: 6px; color: #374151; }
        .highlight-box { background: #eff6ff; border-left: 4px solid #3b82f6; padding: 16px; border-radius: 0 8px 8px 0; margin: 16px 0; }
        .highlight-box p { margin: 0; color: #1e40af; }
        .gear-box { background: #fef3c7; border-radius: var(--radius); padding: 24px; margin: 24px 0; }
        .gear-box h3 { color: #92400e; margin-bottom: 12px; }
        .gear-box ul { list-style: none; margin: 0; }
        .gear-box li { padding: 6px 0; border-bottom: 1px solid rgba(0,0,0,0.05); }
        .gear-box li:last-child { border-bottom: none; }
        .gear-box a { color: #92400e; font-weight: 500; text-decoration: none; }
        .gear-box a:hover { text-decoration: underline; }
        footer { background: var(--primary-dark); color: rgba(255,255,255,0.7); padding: 32px 0; text-align: center; font-size: 13px; margin-top: 48px; }
        footer a { color: var(--accent); text-decoration: none; }
        @media (max-width: 768px) { .price-grid { grid-template-columns: 1fr; } .page-header h1 { font-size: 24px; } nav { display: none; } .mobile-menu-btn { display: block; } }
    </style>
</head>
<body>
<header>
    <div class="container header-inner">
        <a href="../index.html" class="logo"><div class="logo-icon">&#x1F3C6;</div> Hunting License HQ</a>
        <nav><a href="../index.html#states">All States</a><a href="../guides/how-to-get-hunting-license.html">How To Get</a><a href="../cost-comparison.html">Cost Comparison</a></nav>
        <button class="mobile-menu-btn" onclick="document.querySelector('nav').style.display=document.querySelector('nav').style.display==='flex'?'none':'flex'">&#9776;</button>
    </div>
</header>
<div class="container">
    <div class="breadcrumb"><a href="../index.html">Home</a> &rsaquo; <a href="../index.html#states">All States</a> &rsaquo; ${s.name} Hunting License</div>
    <div class="page-header"><h1>${s.name} Hunting License 2026</h1><p class="updated">Last updated: May 2026</p></div>
    <div class="info-box">
        <h2>License Costs at a Glance</h2>
        <div class="price-grid">
            <div class="price-card"><div class="label">Resident</div><div class="price">${s.resident}</div><div class="note">Annual hunting license</div></div>
            <div class="price-card non-resident"><div class="label">Non-Resident</div><div class="price">${s.nonResident}</div><div class="note">Annual hunting license</div></div>
        </div>
        <table class="detail-table">
            <tr><td>Hunter Education</td><td>Required for first-time hunters</td></tr>
            <tr><td>Youth License</td><td>Available for hunters under 17</td></tr>
            <tr><td>Senior Discount</td><td>Available for hunters 65+</td></tr>
            <tr><td>Apply Online</td><td><a href="${s.url}" target="_blank" rel="noopener">${s.agency}</a></td></tr>
        </table>
        <a href="${s.url}" target="_blank" rel="noopener" class="cta-button">Apply for ${s.name} Hunting License &rarr;</a>
    </div>
    <div class="content-section">
        <h2>${s.name} Hunting Overview</h2>
        <p>${s.tip}</p>
        <h3>Popular Game in ${s.name}</h3>
        <ul>
            ${s.game.map(g => `<li><strong>${g}</strong></li>`).join('\n            ')}
        </ul>
    </div>
    <div class="content-section">
        <h2>Hunter Education Requirements</h2>
        <p>${s.name} requires hunter education for first-time hunters. The course is available online or in-person and covers firearm safety, wildlife conservation, hunting ethics, and state-specific regulations.</p>
        <ul>
            <li><strong>Online Course:</strong> Self-paced, approximately 4-8 hours</li>
            <li><strong>In-Person Course:</strong> Usually one weekend day</li>
            <li><strong>Cost:</strong> Approximately $15-25</li>
            <li><strong>Validity:</strong> Once completed, certification is valid for life</li>
        </ul>
    </div>
    <div class="content-section">
        <h2>How to Apply</h2>
        <ol>
            <li>Complete hunter education (if required)</li>
            <li>Visit <a href="${s.url}" target="_blank" rel="noopener">${s.agency} website</a></li>
            <li>Create an account or log in</li>
            <li>Select your license type</li>
            <li>Complete payment</li>
            <li>Print your license or save it to your phone</li>
        </ol>
    </div>
    <div class="gear-box">
        <h3>&#x1F3AF; Recommended Hunting Gear</h3>
        <ul>
            <li><a href="#">Best Hunting Boots for ${s.name} Terrain</a></li>
            <li><a href="#">Top Binoculars for Hunting</a></li>
            <li><a href="#">Essential Hunting Knife Guide</a></li>
            <li><a href="#">Best Camouflage for ${s.name} Hunting</a></li>
        </ul>
    </div>
    <div class="info-box">
        <h2>Related Guides</h2>
        <ul style="list-style:none;margin:0;">
            <li style="padding:8px 0;border-bottom:1px solid var(--border);"><a href="../guides/how-to-get-hunting-license.html" style="color:var(--primary);text-decoration:none;font-weight:500;">How to Get a Hunting License (Complete Guide)</a></li>
            <li style="padding:8px 0;border-bottom:1px solid var(--border);"><a href="../guides/resident-vs-non-resident.html" style="color:var(--primary);text-decoration:none;font-weight:500;">Resident vs Non-Resident License Differences</a></li>
            <li style="padding:8px 0;"><a href="../cost-comparison.html" style="color:var(--primary);text-decoration:none;font-weight:500;">Hunting License Cost Comparison (All 50 States)</a></li>
        </ul>
    </div>
</div>
<footer><div class="container"><p>&copy; 2026 Hunting License HQ. All information is for reference only. Always verify with <a href="${s.url}" target="_blank" rel="noopener">${s.agency}</a>.</p></div></footer>
</body>
</html>`;

const existingSlugs = ['texas', 'montana', 'idaho', 'colorado', 'pennsylvania'];
const toGenerate = states.filter(s => !existingSlugs.includes(s.slug));

const outDir = path.join(__dirname, 'states');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

toGenerate.forEach(s => {
  const filePath = path.join(outDir, `${s.slug}-hunting-license.html`);
  fs.writeFileSync(filePath, template(s), 'utf8');
  console.log(`Created: ${s.slug}-hunting-license.html`);
});

console.log(`\nDone! Generated ${toGenerate.length} state pages.`);
