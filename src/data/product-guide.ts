/* Extra copy for the machine pages: two paragraphs that belong to one machine only.
   Speeds, motors and processes repeat what the page's own specification table says. */
const guide: Record<string, [string, string]> = {
  'gutkha-paper-lamination-machine-manufacturer': [
    'Gutkha sachets are small, so one reel carries many narrow lanes side by side. The bond has to be even across the full width, because a weak edge lane shows up later as an open sachet. This machine applies a thin, measured adhesive layer across the whole web before the paper meets the film or foil.',
    'Printed paper creases more easily than film. Load a flat, dry parent reel, start at low speed and raise the speed only when the paper runs without wrinkles. The rated speed is 400 to 450 meters per minute; the speed for your job depends on the paper and the adhesive.',
  ],
  'pan-masala-paper-lamination-machine-manufacturer': [
    'Pan masala packs often use a barrier layer to hold aroma and keep moisture out. The paper gives the pack its printed face, and the film or foil behind it gives the barrier. This machine joins the two layers with solvent free adhesive, so there is no solvent to dry out of the paper.',
    'Before you order, decide the full pack structure and the sachet size. Those two details set the reel width, the number of lanes and the core size. Send us a printed sample with the paper GSM and we can discuss the working width around it.',
  ],
  'solvent-free-lamination-machine': [
    'In solvent free lamination the adhesive has two parts, and they are mixed just before coating. There is no solvent in it, so nothing has to be evaporated. The coated web goes straight to the laminating rollers, which keeps the machine shorter than a line with a drying chamber.',
    'This type of machine suits converters who run regular orders of film-to-film, film-to-foil or paper laminates. The bond builds up while the finished roll cures, so plan storage space for curing rolls before slitting.',
  ],
  'solvent-free-lamination-machine-india': [
    'This machine is made by Mohindra Mechanical Works in India for converters who laminate film, foil and paper. It works with solvent free adhesive and needs no hot air drying tunnel. The rated speed is 400 to 450 meters per minute.',
    'It can be supplied in a manual, semi-automatic or automatic configuration. A plant with a few long jobs and a plant with many short jobs need different levels of automation, so tell us how many roll changes you expect in one shift.',
  ],
  'mohindra-solventless-lamination-machine-450-mpm': [
    'The rated speed of 400 to 450 meters per minute is useful when the same structure runs for many hours. On a long run, time is lost mainly at roll changes and restarts, so larger and well-wound parent rolls make a real difference to the output of a shift.',
    'Use the rated speed as the upper limit for a suitable structure, not as a promise for every material. Thin film, heavy ink coverage and difficult foil may need a lower speed to give a clean laminate.',
  ],
  'mohindra-solvent-free-lamination-machine-india': [
    'This model covers the everyday structures of a packaging plant: film-to-film, film-to-foil and paper laminates. The coated web travels directly to the second web, with no drying section between them.',
    'You can start with a manual or semi-automatic setup, or choose the automatic one. The working width is built around your roll width and plant layout. Share the widest roll you use today and the widest you expect to use later.',
  ],
  'automatic-solventless-lamination-machine-450-mpm': [
    'Automatic control matters most when an operator has to look after several things at once. The machine manages web tension during the run, so the operator can watch the coating, the edges and the winding of the finished roll.',
    'The rated speed is 400 to 450 meters per minute. To use that speed well, keep the next parent roll, mixed adhesive and empty cores ready before the running roll ends.',
  ],
  'automatic-free-solventless-lamination-machine-india': [
    'This automatic machine laminates film, foil and paper without solvent and without a drying tunnel. The path from coating to lamination is short, and the web is not heated in a dryer on the way.',
    'It suits converters who repeat the same structures every month. Record the coating weight, tension and speed that gave a good roll, and start the next order of the same job from those settings.',
  ],
  'mohindra-combi-lamination-machine-india': [
    'A combi machine is for a plant that receives both types of order. Some customers ask for a solventless laminate, others specify a solvent based adhesive. With two coating heads on one line, you can accept both without installing two separate laminators.',
    'Only one process runs at a time. Group the week’s solventless jobs together and the solvent based jobs together, and you will spend less time on cleaning and changeover.',
  ],
  'automatic-combi-lamination-machine-manufacturer': [
    'Automatic tension control and a web guide are helpful on a combi machine, because the film path changes when you move from one process to the other. The controls keep the web steady after each change.',
    'Plan the electrical load and the ventilation early. The solvent based section has a hot air drying chamber, and it needs more power and air handling than the solventless section.',
  ],
  'high-speed-combi-lamination-machine-450-mpm': [
    'The two sections of this machine have different speed limits. The solventless section runs at up to 450 meters per minute. Solvent based work is slower, because the coated film must have time to dry before the second layer is added.',
    'This model makes sense when most of your volume is solventless and a smaller part must be solvent based. Tell us the monthly quantity of each type, so the machine can be configured around the larger share.',
  ],
  'solventless-combi-lamination-machine-india': [
    'Choose this model when solventless lamination is your main work and solvent based orders come only sometimes. For daily jobs the drying chamber stays off, and the film bypasses the unused coating head.',
    'When a customer asks for a solvent based structure, the second head and the dryer are already on the line. You can take the order without sending it outside.',
  ],
  'solvent-based-combi-lamination-machine-150-mpm': [
    'Choose this model when your customers specify solvent based adhesive for a large part of your orders. The first web is coated and then passes through the hot air chamber, where the solvent evaporates. The second web is added only after this stage.',
    'The solvent based section runs at up to 150 meters per minute. A heavier coating needs more drying time, so the right speed is the one at which the coating is fully dry. For economical orders, the solventless head can be used on the same line.',
  ],
  'solvent-based-and-solventless-combi-lamination-machine-india': [
    'The two processes on this machine differ in one main step. In solvent based mode the coated film goes through a hot air chamber before lamination. In solventless mode it goes directly to the laminating rollers, because there is no solvent to remove.',
    'The choice for each job comes from the adhesive, the pack structure and the end use. If your customer has not fixed the process, compare a sample roll from both modes before you decide.',
  ],
  'automatic-registered-lamination-machine-india': [
    'In window packaging, the clear part of the metalized film must sit exactly behind the printed window area. If the two webs drift, the window moves out of place and the pack is rejected. The Siemens PLC and servo control keep correcting the feed while the roll runs.',
    'Automatic correction works well only when both rolls have a regular repeat length. Measure the repeat on the printed film and on the window film before the trial, and send us both values.',
  ],
  'mohindra-registered-lamination-machine-india': [
    'We make this machine in-house in New Delhi for window packaging in printed and metalized film. The encoder reads the web movement, the motion controller compares it with the required position, and the servo adjusts the feed.',
    'The best starting point is a sample of your own job. Send the printed film, the window film and the repeat length. With these we can discuss the web width, core size and speed for your pack.',
  ],
  'industrial-registered-lamination-machine-manufacturer': [
    'This machine is for plants that run window packaging as regular work, not as an occasional job. Siemens control, a web guide and tension control work together to hold the window position from the start of the roll to the end.',
    'For regular production, agree on a tolerance for the window position with your customer. Check it at the start, in the middle and at the end of each roll, and keep the readings with the job record.',
  ],
  'high-speed-registered-lamination-machine-india': [
    'At 400 to 450 meters per minute, a small error in the feed repeats many times in a few seconds. The servo drive and encoder correct the feed during the run, so the window stays with the print at production speed.',
    'High speed also needs good parent rolls. Uneven tension or a changing repeat length in the supplied film will limit the speed before the machine does. Start with a steady roll and raise the speed in steps.',
  ],
  'mohindra-eco-solventless-lamination-machine-250-mpm': [
    'The ECO range runs at 200 to 250 meters per minute. For many converters this is enough, because short and medium orders spend more time on roll changes than on running. The machine handles film-to-film and film-to-foil laminates without a drying section.',
    'It is a practical choice when you now send lamination work outside and want to bring it into your own plant. Compare your monthly job work quantity with one shift of output at 200 meters per minute.',
  ],
  'compact-eco-solventless-lamination-machine-250-mpm': [
    'Solventless lamination needs no drying chamber, and that saves the most floor space. This compact ECO model is meant for plants where the laminator has to fit beside printing and slitting machines.',
    'When you measure the space, include room for loading parent rolls, removing finished rolls and storing rolls while they cure. Send us a simple floor sketch with the door and pillar positions, and we can plan the layout around it.',
  ],
  'automatic-eco-solventless-lamination-machine-250-mpm': [
    'This model adds automatic operation to the ECO range. Automatic web tension control keeps the film steady while the roll diameter changes, which helps on thin film and on foil.',
    'The speed is 200 to 250 meters per minute, driven by three induction motors with two air brakes. It suits a growing plant that runs regular orders and wants steady quality from every shift.',
  ],
  'eco-solvent-free-lamination-machine-india': [
    'This machine is for converters who want to start solvent free lamination with a lower investment. It laminates film, metallized film and foil at 200 to 250 meters per minute, and it can be manual, semi-automatic or automatic.',
    'Begin with the structure you sell most. When the settings for that job are stable, add the next structure. This keeps material waste low while your operators learn the process.',
  ],
};
export default guide;
