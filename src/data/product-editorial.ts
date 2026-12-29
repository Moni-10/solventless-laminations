export type ProductEditorial = {
  name: string;
  materials: string;
  applications: string[];
  benefits: string[];
  faqs: Array<[string, string]>;
};

const solventlessFaqs = (name: string): Array<[string, string]> => [
  [`Does the ${name} need a drying tunnel?`, 'No. Solvent-free adhesive does not need solvent evaporation, so the web goes from coating to lamination without a hot-air drying tunnel.'],
  [`What details are needed before selecting this machine?`, 'Share the substrate combination, usable web width, roll diameter, adhesive system and expected daily output. These details determine the suitable machine configuration.'],
  [`Can trials be carried out with every film?`, 'A production trial is recommended whenever the film, foil, paper, ink or adhesive changes. Surface treatment and adhesive compatibility must be confirmed before a commercial run.'],
];

const combiFaqs = (name: string): Array<[string, string]> => [
  [`Can both processes run together on the ${name}?`, 'No. The operator selects either the solventless line or the solvent-based line for a job; the unused coating head is bypassed.'],
  [`When is the solvent-based mode useful?`, 'It is useful when the specified adhesive, coating weight or laminate structure requires solvent evaporation in a controlled hot-air chamber.'],
  [`What should be shared for machine configuration?`, 'Send the substrate structures, web width, roll size, target speed, adhesive details, plant power and ventilation information.'],
];

const registeredFaqs = (name: string): Array<[string, string]> => [
  [`What does registered lamination mean on the ${name}?`, 'It means the second web is aligned to a printed repeat or mark so the two layers remain in the intended position during lamination.'],
  [`Is every printed job suitable for registered lamination?`, 'The print repeat, eye mark, web stability and stretch behaviour must be checked first. A sample roll is the best basis for confirming the job.'],
  [`Which job details are required for selection?`, 'Share both substrates, repeat length, eye-mark position, web width, roll diameter and the production speed expected for the actual structure.'],
];

const ecoFaqs = (name: string): Array<[string, string]> => [
  [`Who should consider the ${name}?`, 'It suits converters planning regular solvent-free work who want a compact, production-focused configuration without a solvent drying section.'],
  [`Does ECO mean the machine can laminate every film?`, 'No. ECO describes the machine range, not universal material compatibility. Film treatment, adhesive choice and trial results still decide whether a structure can run.'],
  [`How should the final configuration be chosen?`, 'Choose it from the usable web width, roll weight, substrate structure, adhesive system and realistic shift output—not from speed alone.'],
];

const entries: Record<string, ProductEditorial> = {};
const add = (slug: string, value: ProductEditorial) => { entries[slug] = value; };

add('gutkha-paper-lamination-machine-manufacturer', {
  name: 'Gutkha Paper Lamination Machine',
  materials: 'Built for approved flexible-packaging structures that combine printed paper with film or foil. The paper GSM, film treatment, ink resistance and food-contact compliance must be confirmed by the packaging converter.',
  applications: ['Paper-to-film laminates for small-format sachet stock', 'Printed paper and foil-based barrier structures', 'Reel production before slitting and pouch conversion'],
  benefits: ['Solvent-free coating avoids a solvent evaporation tunnel', 'Controlled web handling helps protect lightweight printed paper', 'Configuration can be matched to the converter’s working width and roll format'],
  faqs: solventlessFaqs('Gutkha Paper Lamination Machine'),
});

add('pan-masala-paper-lamination-machine-manufacturer', {
  name: 'Pan Masala Paper Lamination Machine',
  materials: 'Suitable for qualified printed paper, flexible film and foil combinations used by pan-masala packaging converters. Final suitability depends on paper porosity, ink adhesion, barrier requirement and the selected solvent-free adhesive.',
  applications: ['Printed paper laminate for pan-masala sachets', 'Paper-film and paper-foil packaging reels', 'Laminated stock for downstream slitting and pouch making'],
  benefits: ['No solvent drying section in the lamination path', 'Stable tension control supports repeatable reel quality', 'Machine layout can be planned around the buyer’s job mix'],
  faqs: solventlessFaqs('Pan Masala Paper Lamination Machine'),
});

add('solvent-free-lamination-machine', {
  name: 'Solvent Free Lamination Machine',
  materials: 'Processes compatible treated films, foil and paper-based webs with a two-component solvent-free adhesive. PET, BOPP, CPP, PE and foil structures should be approved through adhesive-supplier guidance and an actual material trial.',
  applications: ['Food and snack packaging laminates', 'Pouch, sachet and lidding-stock production', 'Barrier laminates for household and personal-care packs'],
  benefits: ['Eliminates solvent evaporation from the coating process', 'Short web path reduces material travel through the machine', 'Useful for converters running regular flexible-packaging orders'],
  faqs: solventlessFaqs('Solvent Free Lamination Machine'),
});

add('mohindra-solventless-lamination-machine-450-mpm', {
  name: 'Mohindra Solventless Lamination Machine',
  materials: 'Designed for compatible film, foil and paper webs used in flexible packaging. High-speed production must be validated with the actual gauge, coating weight, surface treatment and roll condition.',
  applications: ['Long-run flexible-packaging laminate reels', 'Two-layer film and film-to-foil structures', 'Production feeding high-volume slitting and pouch lines'],
  benefits: ['450 MPM model for production-oriented solventless work', 'Automatic web control helps maintain alignment as roll conditions change', 'No hot-air dryer is required for solvent evaporation'],
  faqs: solventlessFaqs('Mohindra Solventless Lamination Machine'),
});

add('mohindra-solvent-free-lamination-machine-india', {
  name: 'Mohindra Solvent Free Lamination Machine',
  materials: 'Handles approved combinations of treated film, foil and paper using solvent-free adhesive. Adhesive pot life, mix ratio, coating weight and curing conditions must follow the adhesive supplier’s recommendation.',
  applications: ['Printed film laminate for pouch packaging', 'Film-to-film and film-to-foil conversion', 'General flexible-packaging reel production'],
  benefits: ['Direct coating-to-lamination path without a solvent dryer', 'Made-in-India machine with manufacturer support', 'Working width and roll handling can be specified for the plant'],
  faqs: solventlessFaqs('Mohindra Solvent Free Lamination Machine'),
});

add('automatic-solventless-lamination-machine-450-mpm', {
  name: 'Automatic Solventless Lamination Machine',
  materials: 'Intended for compatible treated films, foil and selected paper webs. Automatic control improves handling, but substrate treatment, adhesive compatibility and good parent rolls remain essential.',
  applications: ['Repeat flexible-packaging orders with frequent roll changes', 'Printed film and barrier laminate production', 'High-output reels for slitting and pouch making'],
  benefits: ['Automatic tension and web-guiding functions reduce manual correction', '450 MPM configuration supports demanding production plans', 'Solvent-free process removes the hot-air drying stage'],
  faqs: solventlessFaqs('Automatic Solventless Lamination Machine'),
});

add('automatic-free-solventless-lamination-machine-india', {
  name: 'Automatic Free Solventless Lamination Machine',
  materials: 'Runs qualified flexible substrates such as treated PET, BOPP, CPP, PE, foil and suitable paper. The exact structure must be tested with the intended inks and solvent-free adhesive.',
  applications: ['Automatic production of two-layer packaging laminates', 'Film-to-film rolls for pouches and sachets', 'Barrier structures using film, foil or coated paper'],
  benefits: ['Automatic web handling supports consistent roll formation', 'No solvent evaporation chamber in the process', 'Settings can be developed around repeat production recipes'],
  faqs: solventlessFaqs('Automatic Free Solventless Lamination Machine'),
});

const combiProducts: Array<[string, string, string[], string[]]> = [
  ['mohindra-combi-lamination-machine-india', 'Mohindra Combi Lamination Machine', ['Mixed solventless and solvent-based job schedules', 'Film, foil and paper laminate production', 'Packaging development requiring more than one adhesive route'], ['Two coating routes in one machine footprint', 'Lets a converter select the process specified for each structure', 'One manufacturer supports the integrated machine']],
  ['automatic-combi-lamination-machine-manufacturer', 'Automatic Combi Lamination Machine', ['Repeat jobs requiring automatic web handling', 'Food, personal-care and household packaging laminates', 'Film-to-film, film-to-foil and selected paper structures'], ['Automatic tension and web-guiding functions', 'Process choice without investing in two separate laminators', 'Recipe-led operation supports planned job changeovers']],
  ['high-speed-combi-lamination-machine-450-mpm', 'High Speed Combi Lamination Machine', ['Long solventless campaigns with occasional solvent-based work', 'High-volume flexible-packaging reel production', 'Barrier laminates for pouch and sachet conversion'], ['450 MPM model for suitable solventless structures', 'Solvent-based capability remains available for specified jobs', 'Shared unwinding, lamination and rewinding sections save floor space']],
  ['solventless-combi-lamination-machine-india', 'Solventless Combi Lamination Machine', ['Plants whose main workload is solventless lamination', 'Occasional structures needing solvent-based adhesive', 'General flexible-packaging laminate reels'], ['Prioritises solventless production while retaining a second process', 'No dryer is used while operating in solventless mode', 'Job selection can follow adhesive and barrier requirements']],
  ['solvent-based-combi-lamination-machine-150-mpm', 'Solvent Based Combi Lamination Machine', ['Solvent-based work requiring controlled drying', 'Packaging structures specified around solvent adhesive', 'Additional solventless jobs on the same line'], ['Up to 150 MPM solvent-based configuration for suitable jobs', 'Hot-air chamber provides the required evaporation path', 'Second coating route broadens the order mix']],
  ['solvent-based-and-solventless-combi-lamination-machine-india', 'Solvent Based and Solventless Combi Lamination Machine', ['Converters serving customers with different adhesive specifications', 'Film, foil and paper-based packaging structures', 'Short and long campaigns grouped by lamination process'], ['Clearly separated coating paths for the two processes', 'Better use of floor space than two independent machines', 'Production can be grouped to reduce cleaning and changeover waste']],
];
for (const [slug, name, applications, benefits] of combiProducts) add(slug, {
  name, applications, benefits,
  materials: 'Works with approved film, foil and paper-based webs. Each structure must be matched to the correct coating head, adhesive, drying requirement, surface treatment and safe operating procedure.',
  faqs: combiFaqs(name),
});

const registeredProducts: Array<[string, string, string[], string[]]> = [
  ['automatic-registered-lamination-machine-india', 'Automatic Registered Lamination Machine', ['Window and pattern-aligned packaging laminates', 'Printed web-to-web registered structures', 'Jobs where artwork position must follow the repeat'], ['Automatic controls reduce continuous operator correction', 'Registration control helps limit cumulative alignment error', 'Suitable for repeat jobs developed from approved sample rolls']],
  ['mohindra-registered-lamination-machine-india', 'Mohindra Registered Lamination Machine', ['Printed flexible packaging with a defined repeat', 'Paper, film or foil structures needing positional alignment', 'Specialty laminate development from customer samples'], ['Purpose-built around the buyer’s repeat and web details', 'Manufacturer support for setup and job development', 'Controlled web transport protects print-to-laminate position']],
  ['industrial-registered-lamination-machine-manufacturer', 'Industrial Registered Lamination Machine', ['Regular industrial production of repeat-aligned laminates', 'Printed packaging reels for downstream conversion', 'Jobs using stable eye marks and consistent parent rolls'], ['Robust configuration for planned production shifts', 'Registration system keeps the second web referenced to the print', 'Web and roll handling can be sized for the production requirement']],
  ['high-speed-registered-lamination-machine-india', 'High Speed Registered Lamination Machine', ['Higher-output repeat-aligned printed laminate reels', 'Long jobs with stable print repeat and substrate quality', 'Registered stock for pouch, sleeve or specialty conversion'], ['Production-focused registered lamination configuration', 'Electronic sensing supports alignment at operating speed', 'Accurate parent rolls help reduce adjustment and waste']],
];
for (const [slug, name, applications, benefits] of registeredProducts) add(slug, {
  name, applications, benefits,
  materials: 'Suitable for dimensionally stable printed films, foil or paper webs carrying a clear registration mark. Repeat accuracy, web stretch, ink condition and sensor contrast must be checked with production samples.',
  faqs: registeredFaqs(name),
});

const ecoProducts: Array<[string, string, string[], string[]]> = [
  ['mohindra-eco-solventless-lamination-machine-250-mpm', 'Mohindra ECO Solventless Lamination Machine', ['Everyday flexible-packaging laminate orders', 'Film-to-film and film-to-foil structures', 'Converters moving from outsourced to in-house lamination'], ['250 MPM production range for suitable structures', 'No solvent dryer reduces the process footprint', 'Straightforward configuration for regular solventless work']],
  ['compact-eco-solventless-lamination-machine-250-mpm', 'Compact ECO Solventless Lamination Machine', ['Plants with limited production floor space', 'Short and medium solventless packaging runs', 'Two-layer film and foil laminate reels'], ['Compact layout uses plant space efficiently', '250 MPM model balances output with a focused specification', 'Short solventless web path simplifies material travel']],
  ['automatic-eco-solventless-lamination-machine-250-mpm', 'Automatic ECO Solventless Lamination Machine', ['Repeat packaging jobs needing automatic web control', 'Film and foil laminate reel production', 'Growing converters planning regular shift output'], ['Automatic functions reduce routine web-handling intervention', '250 MPM configuration suits planned production growth', 'Solvent-free operation avoids hot-air solvent evaporation']],
  ['eco-solvent-free-lamination-machine-india', 'ECO Solvent Free Lamination Machine', ['Entry and mid-level solvent-free packaging production', 'Printed film-to-sealant-film structures', 'Laminate reels for slitting and pouch conversion'], ['Focused specification avoids an unnecessary solvent drying line', 'Compact solvent-free process is easier to plan into a plant', 'Configuration can follow the actual substrate and roll sizes']],
];
for (const [slug, name, applications, benefits] of ecoProducts) add(slug, {
  name, applications, benefits,
  materials: 'Intended for approved treated films, foil and selected paper webs used with solvent-free adhesive. Material gauge, treatment level, ink and adhesive must be verified through supplier guidance and a machine trial.',
  faqs: ecoFaqs(name),
});

export default entries;
