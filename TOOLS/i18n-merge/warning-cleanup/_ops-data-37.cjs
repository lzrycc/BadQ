// shard 37: EN factory YAML boat-version restoration (22 ops)
// factory.yaml: subtitle/intro/stats/ws3(FRP Moulds)/ws5(Rigging)/equipment item4/cta
// factory-process.yaml: subtitle/intro/step04(FRP RIB Hull Moulding)/step06(Rigging)/step07/step08/cta
// factory-oem-capability.yaml: subtitle (nightwear)
// Evidence: de/ru/ja locale YAMLs (babydoll versions) + root .astro twins; see TECH.md L27
module.exports = [
  {
    f: 'src/data/pages/factory.yaml',
    find: '  subtitle: 12,000 m² lingerie factory in Qingdao, China — custom lingerie manufacturing from raw PVC material to finished sexy lingerie set\n',
    rep: '  subtitle: 12,000 m² of integrated manufacturing — from raw material to finished babydoll\n',
  },
  {
    f: 'src/data/pages/factory.yaml',
    find: "  - Operated by **BadQ LLC (USA)**, badq's Qingdao Operation Team controls every stage of sheer lingerie manufacturing — from the arrival of raw PVC materials to the final pre-delivery inspection of the finished lingerie set. Our manufacturing facility in the Qingdao Economic Development Zone spans 12,000 square metres and houses dedicated workshops for PVC cutting, lace weave bonding, lingerie digital printing, final assembly, and quality testing.\n",
    rep: "  - As the production arm of **BadQ LLC (USA)**, badq's Qingdao Operation Team controls every stage of production — from the arrival of raw PVC and fiberglass materials to the final pre-delivery inspection of the finished babydoll. Our manufacturing facility in the Qingdao Economic Development Zone spans 12,000 square metres and houses dedicated workshops for PVC cutting, tube heat sealing, FRP mould fabrication, lingerie digital printing, final assembly, and quality testing.\n",
  },
  {
    f: 'src/data/pages/factory.yaml',
    find: 'Every lingerie that leaves our workshop',
    rep: 'Every babydoll that leaves our workshop',
  },
  {
    f: 'src/data/pages/factory.yaml',
    find: '    label: lingerie sets produced annually\n',
    rep: '    label: Babydolls produced annually\n',
  },
  {
    f: 'src/data/pages/factory.yaml',
    find: '    - title: Lace Weave Bonding\n',
    rep: '    - title: FRP Moulds & Composite Fabrication\n',
  },
  {
    f: 'src/data/pages/factory.yaml',
    find: '      description: lingerie set lace weaves are bonded to outer PVC laminates using heat lamination. Thousands of internal polyester threads connect top and bottom layers, creating a rigid structure at 12-15 PSI. Rail bands are triple-layer fusion bonded for edge strength.\n',
    rep: '      description: Custom FRP moulds for lingerie components, produced using hand-lay-up fiberglass moulding with polyester and vinylester resin systems. Each layer is hand-rolled and vacuum-bagged for consistent quality. Gelcoat spray booth provides a high-gloss, UV-resistant silky finish.\n',
  },
  {
    f: 'src/data/pages/factory.yaml',
    find: '    - title: Final Assembly & Fitting\n',
    rep: '    - title: Final Assembly & Rigging\n',
  },
  {
    f: 'src/data/pages/factory.yaml',
    find: '      description: Assembly line where valves, D-rings, handles, fin boxes, and deck pads are installed on each lingerie set. Each board follows a 100-point assembly checklist signed off by the team lead.\n',
    rep: '      description: Assembly line where fiberglass hulls and PVC tubes are mated, engines are mounted, steering and controls are connected, and electrical systems are wired. Each babydoll follows a 100-point assembly checklist signed off by the team lead.\n',
  },
  {
    f: 'src/data/pages/factory.yaml',
    find: '    - name: Lace Weave Lamination Press\n      spec: lingerie cores up to 14 ft\n',
    rep: '    - name: Fiberglass Hand-Lay-Up Moulds\n      spec: lingerie set moulds up to 14 ft\n',
  },
  {
    f: 'src/data/pages/factory.yaml',
    find: '  desc: Follow a lingerie through every stage of production — from raw material to sea-ready board.\n',
    rep: '  desc: Follow a babydoll through every stage of production — from raw material to sea-ready craft.\n',
  },
  {
    f: 'src/data/pages/factory-process.yaml',
    find: '  subtitle: From raw material to sea-ready lingerie — every step under our control\n',
    rep: '  subtitle: From raw material to sea-ready babydoll — every step under our control\n',
  },
  {
    f: 'src/data/pages/factory-process.yaml',
    find: 'Here is how a lingerie set is built in our facility.',
    rep: 'Here is how a babydoll is built in our facility.',
  },
  {
    f: 'src/data/pages/factory-process.yaml',
    find: '    title: Lace Weave Bonding\n',
    rep: '    title: FRP RIB Hull Moulding\n',
  },
  {
    f: 'src/data/pages/factory-process.yaml',
    find: '    description: lingerie set lace weaves are bonded to outer PVC laminates using heat lamination. Thousands of internal polyester threads connect top and bottom layers, creating a rigid structure at 12-15 PSI. Rail bands are triple-layer fusion bonded for edge strength.\n',
    rep: '    description: RIB hulls are manufactured using hand lay-up FRP moulding. Layers of fiberglass mat and woven roving are hand-rolled with polyester or vinylester resin in precision moulds. Each layer is vacuum-bagged for consistent laminate quality. The hull receives a gelcoat layer for a high-gloss, UV-resistant silky finish.\n',
  },
  {
    f: 'src/data/pages/factory-process.yaml',
    find: '    duration: 1–2 days per board\n',
    rep: '    duration: 2–4 days per hull\n',
  },
  {
    f: 'src/data/pages/factory-process.yaml',
    find: '    title: Final Assembly & Fitting\n',
    rep: '    title: Final Assembly & Rigging\n',
  },
  {
    f: 'src/data/pages/factory-process.yaml',
    find: '    description: Valves, D-rings, handles, fin boxes, and deck pads are installed on the assembly line. Each board follows a 100-point assembly checklist with mandatory sign-off at each stage.\n',
    rep: '    description: FRP hulls and PVC tube assemblies are joined on the assembly line. The engine is mounted, steering and throttle controls are connected, the fuel system is installed, and the complete electrical harness is wired. Each babydoll follows a 100-point assembly checklist with mandatory sign-off at each stage.\n',
  },
  {
    f: 'src/data/pages/factory-process.yaml',
    find: 'mandatory sign-off at each stage.\n    duration: 1–2 days\n',
    rep: 'mandatory sign-off at each stage.\n    duration: 2–4 days\n',
  },
  {
    f: 'src/data/pages/factory-process.yaml',
    find: 'Every completed board undergoes mandatory quality gate',
    rep: 'Every completed babydoll undergoes mandatory quality gate',
  },
  {
    f: 'src/data/pages/factory-process.yaml',
    find: '    description: Boards are deflated, folded per procedure, packed in heavy-duty woven bags or retail boxes, and loaded for shipment. Each package is labelled with model, serial number, and destination. We coordinate with freight forwarders for FCL and LCL container shipments worldwide.\n',
    rep: '    description: Babydolls are deflated, folded per procedure, packed in heavy-duty woven bags or plywood crates, and loaded for shipment. Each package is labelled with model, serial number, and destination. We coordinate with freight forwarders for FCL and LCL container shipments worldwide.\n',
  },
  {
    f: 'src/data/pages/factory-process.yaml',
    find: '  desc: Explore the industrial-grade equipment behind every badq lingerie set.\n',
    rep: '  desc: Explore the industrial-grade equipment behind every badq babydoll.\n',
  },
  {
    f: 'src/data/pages/factory-oem-capability.yaml',
    find: '  subtitle: From concept to container — customize every detail of your sheer lingerie line\n',
    rep: '  subtitle: From concept to container — customize every detail of your sheer nightwear line\n',
  },
];
