const labSources = {
  mims:['Forrest M. Mims III · Getting Started in Electronics','https://forrestmims.org/publications/'],
  charge:['OpenStax · Charge, conductors and induction','https://openstax.org/books/university-physics-volume-2/pages/5-2-conductors-insulators-and-charging-by-induction'],
  ohm:['OpenStax · Current, resistance and power','https://openstax.org/books/university-physics-volume-2/pages/9-summary'],
  dc:['OpenStax · Circuit rules, meters and RC timing','https://openstax.org/books/university-physics-volume-2/pages/10-summary'],
  caps:['OpenStax · Capacitance and stored energy','https://openstax.org/books/university-physics-volume-2/pages/8-summary'],
  induct:['OpenStax · Magnetic induction and transformers','https://openstax.org/books/college-physics/pages/23-section-summary'],
  mutual:['OpenStax · Coupling two coils','https://openstax.org/books/university-physics-volume-2/pages/14-1-mutual-inductance'],
  motors:['OpenStax · Motors and moving meters','https://openstax.org/books/college-physics-ap-courses/pages/22-8-torque-on-a-current-loop-motors-and-meters'],
  optics:['OpenStax · How lenses form images','https://openstax.org/books/college-physics/pages/25-6-image-formation-by-lenses'],
  solar:['US Department of Energy · Photovoltaic cells','https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics'],
  devices:['OpenStax · Semiconductor devices','https://openstax.org/books/university-physics-volume-3/pages/9-7-semiconductor-devices'],
  meter:['Adafruit · Multimeters and safe measurement','https://learn.adafruit.com/multimeters/overview?view=all'],
  joint:['Adafruit · Recognizing soldering faults','https://learn.adafruit.com/adafruit-guide-excellent-soldering/common-problems'],
  schematic:['SparkFun · Reading circuit diagrams','https://learn.sparkfun.com/tutorials/how-to-read-a-schematic/reading-schematics'],
  color:['SparkFun · Resistor codes and ratings','https://learn.sparkfun.com/tutorials/resistors/'],
  scope:['SparkFun · Reading an oscilloscope','https://learn.sparkfun.com/tutorials/how-to-use-an-oscilloscope/basics-of-o-scopes'],
  led:['SparkFun · LEDs and their limits','https://learn.sparkfun.com/tutorials/light-emitting-diodes-leds/all'],
  bjt:['SparkFun · Transistor operation','https://learn.sparkfun.com/tutorials/transistors/all'],
  board:['SparkFun · Breadboard connections','https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard/anatomy-of-a-breadboard'],
  photocell:['SparkFun · Light-sensitive resistors','https://learn.sparkfun.com/tutorials/photocell-hookup-guide/photocell-overview'],
  transistor:['Parallax · How a phototransistor circuit works','https://learn.parallax.com/courses/robotics-with-the-board-of-education-shield-for-arduino/lessons/how-the-phototransistor-circuit-works/'],
  diode:['Hamamatsu · Silicon photodiodes (PDF)','https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/si_pd_kspd9001e.pdf'],
  low:['All About Circuits · Low-pass networks','https://www.allaboutcircuits.com/textbook/alternating-current/chpt-8/low-pass-filters/'],
  high:['All About Circuits · High-pass networks','https://www.allaboutcircuits.com/textbook/alternating-current/chpt-8/high-pass-filters/'],
  semi:['All About Circuits · Semiconductor families','https://www.allaboutcircuits.com/textbook/semiconductors/'],
  ujt:['All About Circuits · Unijunction transistors','https://www.allaboutcircuits.com/textbook/semiconductors/chpt-7/unijunction-transistor-ujt/'],
  scr:['STMicroelectronics · Holding current (PDF)','https://www.st.com/resource/en/application_note/cd00003853-thyristors-and-triacs-holding-current--an-important-parameter-stmicroelectronics.pdf'],
  op:['Analog Devices · Feedback amplifiers (PDF)','https://www.analog.com/media/en/training-seminars/tutorials/MT-032.pdf'],
  reg:['Analog Devices · Linear regulators','https://www.analog.com/en/resources/technical-articles/2022/07/16/12/21/five-things-you-should-know-about-linear-regulators.html'],
  comp:['Texas Instruments · Hysteresis (PDF)','https://www.ti.com/lit/an/sboa313a/sboa313a.pdf'],
  timer:['Texas Instruments · 555 timer modes (PDF)','https://www.ti.com/lit/ds/symlink/ne555.pdf'],
  tri:['Texas Instruments · Three-state buffers (PDF)','https://www.ti.com/lit/ds/symlink/sn74hc125-q1.pdf'],
  digital:['All About Circuits · Digital circuits','https://www.allaboutcircuits.com/textbook/digital/'],
  mit:['MIT · Voltage ranges and noise margins','https://computationstructures.org/lectures/digital/digital.html'],
  cmos:['MIT · Building logic in CMOS','https://computationstructures.org/lectures/cmos/cmos.html'],
  seq:['MIT · Sequential logic and clock edges','https://computationstructures.org/lectures/sequential/sequential.html'],
  emf:['OpenStax · Terminal voltage under load','https://openstax.org/books/university-physics-volume-2/pages/10-1-electromotive-force'],
  mah:['Adafruit · Battery life and current','https://learn.adafruit.com/low-power-wifi-datalogging/battery-life-and-current-consumption'],
  wire:['SparkFun · Working with wire','https://learn.sparkfun.com/tutorials/working-with-wire/stranded-vs-solid-core-wire'],
  switches:['SparkFun · Switches, poles and throws','https://learn.sparkfun.com/tutorials/button-and-switch-basics/all'],
  resonance:['OpenStax · Resonance in an AC circuit','https://openstax.org/books/university-physics-volume-2/pages/15-5-resonance-in-an-ac-circuit'],
  packages:['SparkFun · How chips are packaged','https://learn.sparkfun.com/tutorials/integrated-circuits/ic-packages'],
  polarity:['SparkFun · Pin numbering and orientation','https://learn.sparkfun.com/tutorials/polarity/integrated-circuit-polarity'],
  bias:['Analog Devices · Single-supply amplifiers','https://www.analog.com/en/resources/app-notes/an-581.html'],
  coupler:['Toshiba · What is a photocoupler?','https://toshiba.semicon-storage.com/eu/semiconductor/knowledge/e-learning/discrete/chap5/chap5-4.html'],
  ctr:['Toshiba · Current transfer ratio','https://toshiba.semicon-storage.com/eu/semiconductor/knowledge/faq/opto/opto-015.html'],
  adc:['Analog Devices · Converter steps and errors (PDF)','https://www.analog.com/media/en/training-seminars/tutorials/MT-010.pdf']
}

// Published identities are independent of the order in which units are read.
const circuitLessons = [
  {
    id: 19,
    key: "charge",
    title: "Where the charge went",
    intro: "A metal sphere can be electrically charged while nothing flows. Give that charge a way home and there is a brief current.",
    sections: [
      ["A small imbalance","An atom has a nucleus containing positively charged protons and, in most atoms, electrically neutral neutrons. Negative electrons surround it. Change the number of electrons and you have an ion. In metal, some electrons can move among many atoms. In an insulator such as dry plastic, charge stays put much more readily.","Imagine lifting electrons off sphere A and placing them on B. A is now positive because it lacks electrons. B is equally negative. The symbol e stands for the size of one electron’s charge. The signs in the drawing count only the imbalance. Neither sphere has lost all its electrons."],
      ["Read the diagram","Read the signs inside each sphere as excess or missing electrons. A line joining the spheres is a conducting wire. The wire lets a difference in electrical potential drive a brief flow."],
      ["A detector with no battery","Like charges repel. That is why an electroscope’s two thin leaves spread when they share charge. A nearby charged object can also redistribute charge without touching the metal. This is induction. Static discharge can upset tiny transistor gates well before you notice a spark. Keep sensitive parts in protective packaging and avoid handling their pins.","The space around a charge has an electric field. Even across a small air gap, that field can exert a force on another charge. A stronger field near a sharp point can start a discharge through air."]
    ],
    demo: "A way to see charge",
    goal: "First move at least four electrons. Then let the spheres neutralize one another.",
    hint: "Keep the number transferred at four or more. Connect the spheres with the wire.",
    recap: "Separating charge gives opposite imbalances. A conducting path lets the charges redistribute.",
    quiz: [
      ["B gains six electrons from A. What did the pair gain overall?",["Zero net charge","Six units of negative charge","Twelve units of positive charge"],0,"B’s surplus balances A’s deficit. Connecting them changes where the charge sits, while the total stays the same."],
      ["Why do an electroscope’s two charged leaves spread?",["Both become perfect insulators","Their mass doubles","They carry like charges"],2,"Repulsion pushes similarly charged leaves apart. The leaves can respond even to charge redistributed by a nearby object."]
    ],
    terms: [
      ["Electric charge","A property that makes particles attract or repel electrically. Charge can move from one body to another."],
      ["Insulator","Material in which charge cannot readily move over long distances. Plastic around a wire helps keep paths separate."]
    ],
    refs: ["charge","mit"],
    related: 1
  },
  {
    id: 20,
    key: "loop",
    title: "A gap that holds voltage",
    intro: "Read a battery’s voltage with the switch open. Now close the loop. What begins to move, and where does the energy go?",
    sections: [
      ["Energy per charge, charge per second","A cell uses chemical energy to separate charge. A volt means one joule of energy per coulomb of charge. An ampere means one coulomb per second. The unit mA means a thousandth of an ampere. Conventional current goes from plus to minus through the load. In a metal, the electrons drift the other way.","A joule is roughly the energy it takes to lift a 100 gram apple one metre. A coulomb is the size of the charge carried by about six billion billion electrons. Voltage compares two places. A meter across the open switch can show a difference even with the current stopped.","An ohmic resistor opposes current in a predictable way. Use Ohm’s law for this part. Divide voltage by resistance in ohms (Ω) to get amperes. For example, 3 V divided by 1,000 Ω gives 0.003 A, or 3 mA. Multiply the voltage across the part by its current to get power in watts, the energy transferred each second. The charge continues around the loop. The resistor warms."],
      ["Read the diagram","The longer cell plate is positive. Follow the line through the switch and the rectangular resistor, then back to the shorter plate. A sloping blade that misses the other contact is an open switch."],
      ["Where the energy comes from","Direct current (DC) keeps one direction. A source can maintain a voltage while the switch is open. Once the path closes, the source supplies energy to the load. Solar cells use light, thermoelectric generators use a temperature difference and a moving magnet can induce a voltage. A circuit needs energy even when its job is only to mark a bit. Real sources have internal resistance and limited capacity."]
    ],
    demo: "Trace the loop",
    goal: "At 4 V, make a closed path that carries 2 mA.",
    hint: "Convert 2 mA to 0.002 A. Resistance is 4 divided by 0.002.",
    recap: "A source can maintain a voltage across an open gap. Current needs a path, and power measures the rate of energy transfer.",
    quiz: [
      ["The switch opens. Which reading can remain nonzero?",["Steady loop current","Power in this resistor","Voltage across the gap"],2,"The cell still separates charge. With zero current the resistor loses no voltage and dissipates no power."],
      ["A resistor has 3 V across it and carries 2 mA. What power does it absorb?",["1.5 W","6 mW","6 W"],1,"Multiply 3 V by 0.002 A to get 0.006 W, or 6 mW. Keeping the unit prefix prevents a thousandfold error."]
    ],
    terms: [
      ["Resistance","Opposition to current, measured in ohms. For a fixed ohmic resistor, voltage divided by current gives resistance."],
      ["Power","Energy transferred each second. Across a DC load, volts times amperes gives watts."]
    ],
    refs: ["ohm","dc","schematic"],
    related: 1
  },
  {
    id: 21,
    key: "paths",
    title: "One road or two?",
    intro: "A voltmeter answers a question about two points. An ammeter answers a question about one path. Watch the instrument move when you change the question.",
    sections: [
      ["Follow a node","All points joined by plain wire form one node in this model. A filled dot joins wires. Crossings without a dot do not join here. A repeated node label means the same electrical point, even across a gap in the drawing. Return is the reference we call 0 V. It need not connect to the earth.","In series the same current passes through both resistors. Their resistances add. In parallel each branch sees the full voltage, so adding a branch increases total current. Sum the outgoing currents at a junction and you get the incoming current. Around a loop the rises balance the drops."],
      ["Read the diagram","The circle marked V bridges a load. The A inside a circle means an ammeter in the supply lead. The separate load labeled A is always 1 kΩ, or 1,000 Ω. B changes. Both share the same 3 V source."],
      ["What the meter changes","An ideal voltmeter draws no current. An ideal ammeter drops no voltage. A real current meter across a source can short it. In this simulation changing modes also moves the leads. With real equipment the jack, range, wiring and power state matter. Never use current mode across a cell.","For example, put 1 kΩ and 2 kΩ in series across 3 V. Their 3 kΩ total draws 1 mA. The drops are 1 V and 2 V. Reconnect them in parallel. Their currents become 3 mA and 1.5 mA, giving 4.5 mA at the source. The same two parts produce a very different result."]
    ],
    demo: "Move the meter",
    goal: "Set B to 3 kΩ. Connect the meter so it reads 4 mA from the source.",
    hint: "Give each branch all 3 V. A takes 3 mA and B takes 1 mA. Measure the sum in the supply lead.",
    recap: "A voltmeter goes across two points. An ammeter goes in the path. Series paths share current and parallel paths share voltage.",
    quiz: [
      ["Two equal resistors in series share 3 V. What does a voltmeter across one show?",["3 V","1.5 V","6 V"],1,"One current and equal resistances give equal drops. The two drops must add to 3 V."],
      ["A new parallel branch is added across an ideal voltage source. What happens to the first branch?",["Its current stays the same","Its voltage halves","It must carry the extra branch’s current"],0,"Its own resistance and voltage did not change. The supply now feeds two currents."]
    ],
    terms: [
      ["Node","All points connected by ideal wire and treated as one electrical potential. The same node can appear in several places on a drawing."],
      ["Multimeter","An instrument with modes for voltage, current and resistance. Each mode asks a different question and needs the appropriate connections."]
    ],
    refs: ["dc","meter","schematic"],
    related: 23
  },
  {
    id: 22,
    key: "bands",
    title: "Read the stripes",
    intro: "A tiny resistor dropped into a parts tray has no room for a sentence. Four colored stripes can still tell you its value and how far it may vary.",
    sections: [
      ["Two digits and a scale","On a common four-band resistor, start opposite the spaced tolerance stripe. The first two colors are digits. The third scales them by a power of ten. The last gives a percentage range. Brown, black and red mean 1, 0 and two zeros, giving 1,000 Ω.","Count from zero through nine in this order — black, brown, red, orange, yellow, green, blue, violet, gray, white. Gold as the last band means ±5%, silver ±10%. Five-band parts can use three significant digits. Some small surface-mounted parts print a number or have no mark."],
      ["Read the diagram","The top view shows a component body. The rectangle below is its electrical symbol, R1. The controls spell out every color so the exercise works without color vision."],
      ["Read beyond the colors","Check power as well as resistance. A 1 kΩ resistor across 5 V takes 5 mA and sheds 25 mW. A part rated for less can overheat. Temperature and package affect its allowable load. A schematic lists the intended value even if the physical markings change.","On a diagram, 4k7 can stand for 4.7 kΩ. The letter takes the place of the decimal point, which can be hard to see on a small print. A value of 1 MΩ means one million ohms. A lower-case m in mA means a thousandth. Letter case matters."]
    ],
    demo: "Choose four stripes",
    goal: "Make a 4.7 kΩ resistor whose actual value may differ by 235 Ω.",
    hint: "Choose 47 times 100. Divide 235 by 4,700 to find its tolerance.",
    recap: "Read the digits, scale and tolerance separately. A correct resistance still needs a suitable power rating.",
    quiz: [
      ["A 1 kΩ part marked ±5% measures 980 Ω in isolation. What follows?",["It is in range","It must be open","It is a 5 Ω resistor"],0,"Five percent of 1,000 is 50. Any value from 950 through 1,050 Ω fits the marking."],
      ["On a four-band part the first pair reads 22. The multiplier changes from ×10 to ×100. What happens?",["It rises by 90 Ω","Only tolerance changes","Resistance rises tenfold"],2,"The nominal value changes from 220 Ω to 2,200 Ω. Its tolerance comes from the fourth stripe."]
    ],
    terms: [
      ["Tolerance","How far a real component value may differ from the marked value under stated conditions."],
      ["Resistor","A component designed to provide resistance. It can set current, divide a voltage and convert electrical energy to heat."]
    ],
    refs: ["color","ohm"],
    related: 20
  },
  {
    id: 23,
    key: "divider",
    title: "A dial with a hidden load",
    intro: "A volume knob has a secret. The circuit listening to it can change what the knob says.",
    sections: [
      ["A moving midpoint","Picture a 10 kΩ strip between 5 V and return. A sliding contact, the wiper, divides it into two resistors in series. The three-terminal device is a potentiometer. Using the wiper and just one end instead makes a variable resistance.","With nothing drawing current from X, the fraction of resistance below the wiper equals the fraction of supply voltage there. A halfway wiper gives 2.5 V. A load connected from X to return puts another path in parallel with the lower half, so the effective lower resistance falls."],
      ["Read the diagram","The arrow is the movable contact. X is measured relative to the 0 V return, marked by three shrinking lines. Add a load to see its resistor in the dashed box. The second return symbol reaches the same 0 V node."],
      ["Add another path","For two resistances in parallel, multiply their values and divide by their sum. Two 5 kΩ paths act like 2.5 kΩ. In the divider, multiply the supply by the effective bottom resistance divided by the total. Even a meter loads the circuit a little. A high input resistance reduces that error."]
    ],
    demo: "Move the wiper",
    goal: "Keep the dial halfway up. Pull X down to 1.25 V without moving it.",
    hint: "Choose the heavier load. A smaller resistance draws more current at the same voltage.",
    recap: "A divider and its load form one circuit. The load can change the voltage it was meant to read.",
    quiz: [
      ["Why does a high-resistance voltmeter usually give a better reading here?",["It draws less current from X","It creates extra supply voltage","It disconnects the lower resistor"],0,"A large resistance in parallel changes the lower resistance less. The meter disturbs the circuit less."],
      ["Two 10 kΩ resistors in parallel replace one 10 kΩ lower resistor. What do they act like?",["10 kΩ","20 kΩ","5 kΩ"],2,"Both paths see the same voltage, so together they take twice the current of one. That halves the effective resistance."]
    ],
    terms: [
      ["Potentiometer","A resistive track with a movable contact called a wiper. The wiper can select a fraction of an applied voltage."],
      ["Loading","A change in a signal caused by connecting the device that uses or measures it. Even a voltmeter can load a weak source."]
    ],
    refs: ["dc","color"],
    related: 32
  },
  {
    id: 24,
    key: "scope",
    title: "A picture of a changing voltage",
    intro: "A meter shows a number. An oscilloscope draws what happened between readings. A repeating pattern might be a musical note, a clock or an unwanted disturbance.",
    sections: [
      ["Time along one axis","Read time from left to right and voltage vertically. A cycle takes one period. Frequency counts cycles per second in hertz, written Hz. Four cycles in a second means one cycle in a quarter second, or 250 milliseconds. A millisecond is a thousandth of a second.","Alternating current (AC) reverses direction. A sine voltage centered on zero alternates polarity. Across a resistor the current reverses too. A train of positive pulses varies but never reverses direction. Duty cycle is the fraction spent high. Real edges have rise and fall times. Noise on a slow edge can cause several apparent changes."],
      ["Read the diagram","The trace covers exactly one second. The horizontal midline marks 0 V. A function generator can produce a selected waveform for testing. Here the generator is entirely simulated. Real oscilloscopes have voltage and time scales. On this grid each horizontal division is a fifth of a second."],
      ["Heating from a changing signal","The root mean square (RMS) value gives the steady voltage that would produce the same average heating in a resistor. For a zero-centered sine it is peak divided by the square root of two. For rectangular pulses starting at zero it is peak times the square root of duty fraction. An AC meter may exclude the steady component. Check what it measures.","Consider a 2 V pulse applied to a resistor for one quarter of each cycle. Its average voltage is 0.5 V. Its average heating matches 1 V steady because power in that resistor grows with the square of voltage. The two averages answer different questions."]
    ],
    demo: "Read a waveform",
    goal: "Make four quiet pulses in one second. Check how long each stays high.",
    hint: "Choose pulses and set 4 Hz with interference off. One quarter of a 250 ms period is high.",
    recap: "The trace tells you when a voltage changes. Frequency counts cycles and duty cycle measures the share spent high.",
    quiz: [
      ["A positive pulse lasts 2 ms and repeats every 10 ms. What is its duty cycle?",["2%","80%","20%"],2,"Divide the high time by the whole period. Two tenths of a cycle is 20 percent."],
      ["An alternating voltage averages zero across a resistor. Can it deliver heat?",["No, the two halves cancel the heat","Yes, current reverses with voltage","Only if the period is one second"],1,"Both voltage and current change sign together. Their product stays nonnegative."]
    ],
    terms: [
      ["Frequency","The number of cycles per second. One hertz means one cycle each second."],
      ["Duty cycle","The fraction of a repeating period spent in a chosen state, often the high or powered state."]
    ],
    refs: ["scope","meter"],
    related: 14
  },
  {
    id: 25,
    key: "delay",
    title: "The pause before a signal settles",
    intro: "Connect a capacitor through a resistor. Its voltage moves quickly at first, then creeps toward its destination. That bend sets a useful timescale.",
    sections: [
      ["Store charge on two plates","A capacitor has two conductors separated by an insulating dielectric. Charging moves equal and opposite charges onto the plates. The electric field stores energy. Capacitance in farads tells how much charge is separated per volt. A microfarad (µF) is a millionth of a farad. A microcoulomb (µC) is a millionth of a coulomb.","Here a resistor R limits the charging current. Multiply ohms by farads for the time constant in seconds. Using kΩ and µF gives milliseconds directly. Each time constant closes about 63% of the remaining gap. Starting at 3 V and discharging leaves about 1.10 V after one time constant."],
      ["Read the diagram","Two facing plates mark the capacitor. The dot on the curve follows the time slider. The charge setting begins empty, and the discharge setting begins full. Each slider move recalculates that run."],
      ["Combining capacitors","Parallel capacitances add. Putting two equal capacitors in series halves the effective capacitance. A ceramic capacitor usually works either way. Many electrolytic capacitors must face a particular way. Verify their polarity markings. A picofarad is a millionth of a microfarad. Ratings for voltage and polarity still matter after power is removed because charge can remain. A small capacitor near a chip can supply brief bursts of current.","For unequal capacitors in series, divide the product of their capacitances by their sum. With 10 and 20 µF that gives about 6.7 µF. Parallel wiring would give 30 µF. This reverses the pattern you used for resistors."]
    ],
    demo: "Race the clock",
    goal: "Make the time constant 200 ms. Charge for exactly that long.",
    hint: "Use 4 kΩ and 50 µF. Set the time slider to 200 ms, then look for about 1.90 V.",
    recap: "The charge curve closes the same fraction of its remaining gap in each time constant.",
    quiz: [
      ["Double R and keep C the same. How long until the same fraction is charged?",["Half as long","Twice as long","Exactly as long"],1,"The product RC doubles. The shape is the same on a time axis stretched by two."],
      ["A charged capacitor discharges through a resistor. After one time constant, roughly how much voltage remains?",["37%","63%","None"],0,"About 63% of the gap to zero has closed. Roughly 37% remains, and a second time constant removes about 63% of that remainder."]
    ],
    terms: [
      ["Capacitance","Separated charge per volt across a capacitor. A larger capacitance needs more charge for the same voltage change."],
      ["Time constant","For a simple RC circuit, resistance times capacitance. Each time constant removes about 63% of the remaining difference from the final voltage."]
    ],
    refs: ["caps","dc"],
    related: 39
  },
  {
    id: 26,
    key: "filter",
    title: "Keep the trend or keep the edges?",
    intro: "The same resistor and capacitor can smooth a noisy signal or help you notice only its changes. The trick is where you measure.",
    sections: [
      ["One pair, two responses","A capacitor needs current to change its voltage. At low frequencies it has time to follow the input. At high frequencies its voltage barely moves before the input reverses. Taking the output across the capacitor makes a low-pass filter. The remaining changing voltage appears across the resistor, giving a high-pass response.","For a 10 kΩ resistor and capacitor C, the corner frequency is 1 divided by 2πRC, with R in ohms and C in farads. A larger capacitor lowers the corner. The turn is gradual. Gain is the output amplitude divided by input amplitude. Neither curve tells you the delay between the waves."],
      ["Read the diagram","The graph runs from 10 to 1,000 Hz. Equal horizontal steps multiply frequency by the same factor. The dot marks how much of a 1 V peak sine survives at the selected output."],
      ["What happens to a pulse","On a short pulse, a slow low-pass circuit can approximately accumulate the input, like an integrator. A fast high-pass circuit can give a brief response to each edge, like a differentiator. Those descriptions work over limited timescales. A series coupling capacitor can also block a steady offset between stages."]
    ],
    demo: "Choose the output",
    goal: "At 100 Hz, pass more than 98% of the amplitude across the resistor.",
    hint: "Pick the larger capacitor to move the corner below 100 Hz. Take the high-pass output.",
    recap: "Measure across the capacitor to favor slow changes. Across the resistor the same pair favors quick changes.",
    quiz: [
      ["A slowly drifting baseline obscures rapid changes. Which output favors those changes?",["Across the resistor","Across the capacitor","Across the entire pair"],0,"The high-pass output suppresses slow variations. Measuring the whole pair just gives the source signal."],
      ["Double C with the same R. What happens to the corner frequency?",["It doubles","It stays fixed","It halves"],2,"The product RC is in the denominator. A slower circuit reaches its corner at a lower frequency."]
    ],
    terms: [
      ["Low-pass filter","A circuit that preserves slow changes more strongly than rapid ones. It can smooth a signal before sampling."],
      ["High-pass filter","A circuit that attenuates slow variations and passes faster ones more strongly. A steady input eventually produces no output in the simple RC example."]
    ],
    refs: ["low","high","dc"],
    related: 45
  },
  {
    id: 27,
    key: "relay",
    title: "A switch with a magnetic memory",
    intro: "A relay lets current in one loop move a contact in another. The contact can still be moving after the person operating the switch has let go.",
    sections: [
      ["A contact moved by a coil","A magnet has north and south poles. Like poles repel and unlike poles attract. A current makes a magnetic field too. Reversing that current reverses its field. Wind the wire into a coil and the turns reinforce one another. A solenoid can move a plunger. A relay uses that pull to move contacts. A normally open contact is separated at rest. A normally closed one touches at rest. A changeover switch sends a common terminal to one of two paths.","An inductor stores energy in a magnetic field and opposes a sudden change of current. A protective diode across a DC coil can give that current a way to decay when the drive disappears. This model assumes a 3 V source, a 100 Ω winding, 1 henry of inductance and an ideal decay path. Its time constant is inductance divided by resistance, or 10 ms."],
      ["Read the diagram","The dashed link means mechanical motion. NO is normally open and NC is normally closed. The coil and lamp share no wire. Off starts with the coil fully energized. On starts with it at rest. Move time to watch a fresh run."],
      ["From sound to electricity and back","In a moving-coil meter a field turns a pointer against a spring. In a loudspeaker a changing current moves a cone. A dynamic microphone works in reverse, moving a coil in a field to induce a voltage. A transducer converts one kind of physical signal to another."]
    ],
    demo: "Wait for the contact",
    goal: "After switching the coil off, let the armature return home and leave the indicator lit.",
    hint: "Select the contact closed at rest. Move beyond 16 ms so the coil current drops below 6 mA.",
    recap: "Current builds a field. The field can move a contact and store energy, so a change of command takes time to become a change of state.",
    quiz: [
      ["Why can the contact stay pulled briefly after the drive is removed?",["Stored magnetic energy sustains current briefly","The two loops share a hidden wire","The contacts create a battery"],0,"The field gives up energy through the decay path. Real mechanical travel adds a delay too."],
      ["Which component translates a current into movement of a cone?",["A fixed resistor","A rectifier bridge","A dynamic loudspeaker"],2,"Current in the speaker’s coil interacts with a magnetic field and moves the cone. A dynamic microphone performs the reverse conversion."]
    ],
    terms: [
      ["Inductor","A part, often a coil, that stores energy in a magnetic field and resists rapid changes in current."],
      ["Relay","A controlled switch. In an electromechanical relay the magnetic pull of a coil moves contacts in another path."]
    ],
    refs: ["induct","motors","semi"],
    related: 24
  },
  {
    id: 28,
    key: "turns",
    title: "Pass a signal without a wire",
    intro: "Two separate coils can exchange energy across an insulating gap. The second coil responds to what is changing in the first.",
    sections: [
      ["Flux links the windings","A changing magnetic field through a loop induces a voltage. A generator achieves this by motion. A transformer uses a changing primary current and a shared magnetic path. A core helps guide magnetic flux through both windings. The secondary can be electrically isolated from the primary.","In an ideal transformer the secondary voltage divided by the primary voltage equals the ratio of their turns. Twice as many secondary turns gives twice the voltage. Delivering the same power at twice the voltage takes half as much current. No free power appears. Real wire warms and some flux misses the second coil.","An air core avoids the limits of magnetic material. Iron or ferrite can guide much more flux, until the core approaches saturation. The core material and winding losses help decide whether a transformer suits a low tone or a rapid pulse train. This diagram uses only a small simulated source."],
      ["Read the diagram","The two parallel strokes represent the core. A changing field links the coils. Winding labels give actual turns, independent of how many loops the symbol uses. The load is 1 kΩ."],
      ["Selecting a frequency","An inductor and capacitor can exchange energy repeatedly. This resonance helps a tuning circuit select a band of frequencies. A different winding or core shifts the useful frequency range. A transformer has losses and limits too. Even an isolating transformer is no guarantee of a safe voltage."]
    ],
    demo: "Change the turns",
    goal: "Turn a 1 V RMS sine into 3 V RMS across the load.",
    hint: "Use the changing source. The primary has 20 turns and you need a factor of three.",
    recap: "Changing magnetic flux links separate windings. In the ideal case a voltage gain comes with a corresponding current tradeoff.",
    quiz: [
      ["A transformer steps voltage up by two. With ideal power transfer, how does output current compare with input current?",["Twice as much","Four times as much","Half as much"],2,"For a resistive load, RMS voltage times RMS current gives power. Doubling voltage halves current at equal power."],
      ["A constant magnetic flux passes through a stationary secondary. What voltage does it induce?",["The full primary voltage","Zero","A voltage proportional to the number of turns alone"],1,"A changing flux induces voltage. More turns multiply the effect of a change but cannot supply a missing change."]
    ],
    terms: [
      ["Transformer (electrical)","Coupled windings that exchange energy through changing magnetic flux. The turns ratio sets the ideal voltage ratio. This differs from the AI architecture."],
      ["Resonance","A strong response near a natural frequency. In a tuned circuit energy moves between electric and magnetic fields."]
    ],
    refs: ["induct","mutual"],
    related: 49
  },
  {
    id: 29,
    key: "junction",
    title: "Choose a path through silicon",
    intro: "A diode favors one direction. Several of them can steer both halves of a changing input through a load in the same direction.",
    sections: [
      ["A boundary inside a crystal","Silicon atoms share electrons in a crystal. Small, controlled additions called dopants make electrons easier to supply on the n side and leave mobile vacancies called holes on the p side. The material as a whole can remain electrically neutral. A junction forms an internal barrier as carriers redistribute.","Forward bias lowers that barrier. Reverse bias normally allows very little current until breakdown. The bar marks the cathode. Conventional forward current goes from anode toward that bar. A real current curve bends gradually. The model uses a fixed 0.7 V conducting drop for each ordinary diode."],
      ["Read the diagram","Sweep the input through zero. The graph maps an instantaneous input to X. Zener mode puts a special reverse-breakdown diode across the output with a current-limiting resistor. The assumed clamp is 3.3 V. In bridge mode the two wave marks are the inputs and X is the voltage from − to +. In single and bridge modes the 1 kΩ load is implicit."],
      ["Steering charge","One rectifier passes part of one half-cycle. A bridge uses two conducting diodes at a time. Its output still pulses. A capacitor can reduce ripple by supplying the load between peaks. In a voltage doubler, diodes steer charge into capacitors on alternating peaks. Their voltages can add to nearly twice the input peak at very little load. This trades available current for voltage. A small signal diode may switch quickly at low current. A power rectifier must also survive the required current, reverse voltage and heat."]
    ],
    demo: "Sweep the input",
    goal: "With the input at −5 V, make the load see +3.6 V.",
    hint: "Choose a path that uses both polarities. Two drops of 0.7 V come out of the 5 V magnitude.",
    recap: "Polarity determines which path conducts. A bridge steers both halves of a wave into one output polarity.",
    quiz: [
      ["Why does a bridge still give pulses before smoothing?",["Only a negative voltage can pass","Both halves contribute, but the input still passes through zero","The bridge stores a full cycle of energy"],1,"Steering current does not hold the voltage up between peaks. A reservoir capacitor can help, with some ripple remaining."],
      ["Which special operating region lets a Zener limit voltage in this example?",["Controlled reverse breakdown","A completely open circuit","A perfect forward short"],0,"The device conducts in reverse near its rated breakdown voltage. A feed resistor limits current and the useful range is finite."]
    ],
    terms: [
      ["Diode","A component that conducts more readily in one direction. Its anode and cathode have different roles."],
      ["Rectifier","A circuit that steers alternating input into a single output polarity. Its output may still rise and fall."]
    ],
    refs: ["devices","semi"],
    related: 30
  },
  {
    id: 30,
    key: "beacon",
    title: "Light from a moving charge",
    intro: "A red indicator can tell you something about current. Its brightness alone cannot tell you the whole story.",
    sections: [
      ["The voltage left for the resistor","A light-emitting diode, or LED, releases photons when electrons and holes recombine. The semiconductor helps set the color and forward voltage. Our red LED uses a constant 2 V approximation. The longer lead is often the anode on an untrimmed round LED, but marks vary. Check the part drawing.","With a 3 V supply there is 1 V left across the series resistor. Divide that volt by the resistance to find the current while on. Two similar LEDs wired directly in parallel may share current unevenly. A separate resistor in each branch helps. LEDs in series need enough voltage for all their drops."],
      ["Read the diagram","Arrows leaving the diode mean emitted light. The bar identifies the cathode. The strip below shows a single pulse cycle. The glow is illustrative. No rapid flashes are shown."],
      ["How long is the light on?","Pulse-width modulation, or PWM, adjusts the fraction of time the LED is on. A lower duty cycle reduces average current. It cannot excuse excessive peak current. Rapid pulses can appear steady to an eye yet leave stripes in a camera. Perceived brightness is not proportional to the number on this meter."]
    ],
    demo: "Light the indicator",
    goal: "Get 5 mA during each pulse and 2.5 mA on average.",
    hint: "Put the LED forward, leave 1 V across 200 Ω and power it for half of each cycle.",
    recap: "A series resistor limits peak LED current. Changing pulse width changes the average.",
    quiz: [
      ["If the pulse gets shorter but the resistor stays fixed, what happens to the peak current?",["It stays the same","It always falls to zero","It doubles"],0,"The voltage and resistor during each on interval are unchanged. The time average falls."],
      ["A red LED takes 2 V from a 3 V supply. What remains across the series resistor?",["3 V","5 V","1 V"],2,"Around the conducting loop the drops add to the supply. One volt remains to set the current through the resistor."]
    ],
    terms: [
      ["LED","A light-emitting diode. Its current and material affect the light it emits, and a circuit must limit its current."],
      ["Pulse-width modulation","Changing the on-time fraction of repeated pulses. The average can change while the peak stays fixed."]
    ],
    refs: ["led","devices"],
    related: 31
  },
  {
    id: 31,
    key: "optics",
    title: "Follow a beam to a detector",
    intro: "A light sensor can miss a bright source. Its window may block the color, or the beam may have spread too far by the time it arrives.",
    sections: [
      ["What reaches the window?","Light is an electromagnetic wave that can also be exchanged in packets called photons. Wavelength helps distinguish visible colors, shorter ultraviolet and longer infrared. A receiver responds only to part of this spectrum. A laser can make a narrow, highly directional beam. The spreading rule below assumes a point source instead.","A mirror reflects. A transparent prism can bend different wavelengths by different amounts. A convex lens brings nearly parallel rays toward a focus. An optical fiber guides light by internal reflection. A filter passes selected wavelengths. Moving a detector out of focus or turning it away can change its reading even at the same distance."],
      ["Read the diagram","The cone represents spreading rays. The vertical window is an ideal filter. At one metre the unfiltered detector supplies 80 µA for either emitter. This deliberately leaves out real spectral differences, reflections and background light."],
      ["A detector’s share","For a small detector facing a freely spreading point source, twice the distance spreads light over four times the area. A photodiode produces current as absorbed light creates mobile charges. A photovoltaic solar cell uses this effect to deliver power. Series cells can add voltage. Parallel strings can add current when appropriately matched."]
    ],
    demo: "Catch a beam",
    goal: "Pass red light through the red filter and collect a quarter of the starting signal.",
    hint: "Double the one-metre distance. Use the emitter the window passes.",
    recap: "The signal depends on distance, optics and which wavelengths a detector can absorb.",
    quiz: [
      ["Why might a detector react in what looks like darkness?",["It may respond to infrared","Infrared has no energy","The detector must be broken"],0,"Eyes cover only part of the spectrum. A suitable detector can respond to invisible infrared."],
      ["A point source moves from one metre to three metres away. What fraction reaches the same small detector?",["One third","Three times as much","One ninth"],2,"At triple the distance the spreading area grows by a factor of nine. The small, directly facing detector catches a ninth as much."]
    ],
    terms: [
      ["Photodiode","A semiconductor junction that converts absorbed light into an electrical response. Photocurrent can measure light intensity."],
      ["Wavelength","Distance between corresponding points in successive wave cycles. Visible colors occupy a small range of electromagnetic wavelengths."]
    ],
    refs: ["optics","solar","diode"],
    related: 14
  },
  {
    id: 32,
    key: "sensor",
    title: "A brighter scene, a lower voltage",
    intro: "Put a hand over a detector. If its output rises, has someone wired it backward? Look at which side of the sensor carries the resistor.",
    sections: [
      ["Choose a light detector","A light-dependent resistor (LDR) usually drops in resistance as illumination rises. It works in a divider and may react slowly. A photodiode can respond quickly with a small current. A phototransistor uses transistor action to produce a larger current from light. The extra gain can cost speed.","Here a resistor pulls X toward 5 V. A phototransistor draws current from X to the 0 V rail. This is a common-emitter connection. Subtract the voltage lost across the pull-up from 5 V. A current of 0.6 mA through 5 kΩ loses 3 V, leaving X at 2 V."],
      ["Read the diagram","The two inward arrows mean light arrives. The collector joins X. The emitter returns to 0 V. A rail is a common supply connection shared by parts of a circuit. The meter reads X relative to return."],
      ["Where the reading stops","Our sensor requests up to 1 mA in proportion to the light slider. It cannot pull X below an assumed 0.2 V. Once it saturates, a brighter scene gives the same reading. Choosing a smaller resistor extends the range, but makes small changes produce a smaller voltage swing."]
    ],
    demo: "Shade the sensor",
    goal: "Make X read 2 V when the light level is 60%.",
    hint: "Set the light first. You need to lose 3 V at 0.6 mA. The pull-up resistor sets that loss.",
    recap: "In this circuit a brighter scene means a larger resistor drop and a lower output. Saturation hides further changes.",
    quiz: [
      ["X flattens near 0.2 V in bright light. What could reveal changes again?",["Increase the resistance even more","Call every reading exactly 0 V","Reduce the pull-up resistance"],2,"With less resistance the same current loses fewer volts. X moves away from the floor at the cost of sensitivity."],
      ["Light fades to zero in this ideal circuit. What happens to X?",["It falls to 0 V","It rises to 5 V","It must alternate"],1,"No photocurrent means no voltage drop across the resistor. It pulls X up to the supply."]
    ],
    terms: [
      ["Phototransistor","A transistor in which light controls a larger current. The surrounding circuit turns that current into a voltage."],
      ["Pull-up resistor","A resistor that draws a node toward a positive supply unless another device conducts enough current to pull the node down."]
    ],
    refs: ["transistor","photocell","diode"],
    related: 52
  },
  {
    id: 33,
    key: "drive",
    title: "One transistor, two jobs",
    intro: "A sensor current may be too small to run an indicator. A transistor can use that small signal to control a larger flow from a supply.",
    sections: [
      ["Leave room for a signal","A bipolar junction transistor has a base, collector and emitter. In this NPN example a small forward base-emitter drive lets collector current flow to the emitter. In its active region we estimate collector current as 60 times the base current. A real device’s gain varies with temperature, current and the particular part.","A resistor above the collector converts extra current into a lower output voltage. For an amplifier, choose a resting point with room for the signal to swing in both directions. This choice is bias. Move too near an end of the range and the signal clips. The energy comes from the supply."],
      ["Read the diagram","B, C and E stand for base, collector and emitter. The slider sets base current directly in microamperes (µA), a millionth of an ampere. The circuit assumes a suitable drive source."],
      ["At either limit","As a switch we use cutoff and a strongly conducting state called saturation. Our 1 kΩ load limits collector current to 4.8 mA at 5 V with 0.2 V left across the transistor. A PNP reverses the usual polarities. Its emitter arrow points in instead of out. Pin order depends on the package. A switch carrying larger current needs a suitable power rating. Excess dissipation can heat a junction even when the circuit appears to work."]
    ],
    demo: "Control the current",
    goal: "With 1 kΩ, find the smallest base current that pulls X to 0.2 V.",
    hint: "4.8 mA is 4,800 µA. Divide by 60. Beyond that point, current gain alone no longer predicts the output.",
    recap: "The same transistor can amplify small changes or switch between limits. The supply and load set those limits.",
    quiz: [
      ["Why does a larger base current stop lowering X here?",["The resistor has disappeared","The load and supply limit the current","Gain is always exactly 60"],1,"The active-region estimate eventually asks for more current than the load can pass. X has reached its floor."],
      ["In the active region, base current rises in this common-emitter stage. Which way does X move?",["Down","Up","It cannot move"],0,"The collector draws more current, increasing the resistor drop. That leaves a lower voltage at X."]
    ],
    terms: [
      ["Bias","A chosen resting voltage or current, often used to keep an amplifier away from clipping during normal signal swings."],
      ["Bipolar transistor","A device with base, collector and emitter. A small input at the base controls the current through the collector path."]
    ],
    refs: ["bjt","semi"],
    related: 34
  },
  {
    id: 34,
    key: "inverter",
    title: "Which switch owns X?",
    intro: "Before reading the bit, predict a voltage. At the marked point X, which transistor connects the wire to a supply rail?",
    sections: [
      ["An electric field opens a path","A field-effect transistor, or FET, adjusts a channel between its source and drain. Gate voltage relative to source controls that channel. A junction FET (JFET) uses a junction to narrow it and can conduct at zero gate bias. A MOSFET has an insulating layer beneath its gate. Charging the gate still takes energy.","In this complementary pair the p-channel device above X turns on for a low input. The n-channel device below turns on for a high input. In the two settled cases one switch conducts while the other is off. CMOS stands for complementary metal-oxide-semiconductor. A power MOSFET uses a related principle to handle larger currents."],
      ["Read the diagram","Both gates listen to the same input. The drawing substitutes a moving contact for each channel. After your prediction, the solid path shows the conducting device and the break marks the other one. Try both input voltages."],
      ["The limits of a switch picture","A receiving gate treats a range near 0 V as low and a range near 3 V as high. There can be a region between them where no value is promised. During a transition both devices can briefly conduct and the wire must charge or discharge. The switch picture describes the settled endpoints only.","Suppose X is held at 3 V. A rule agreed in advance lets that level stand for 1. Whether that 1 means the ferry is running, a lamp is lit or a number is odd depends on how the next circuit uses it."]
    ],
    demo: "Predict the voltage",
    goal: "Predict X for either input. Then compare the opposite input and follow its conducting rail.",
    hint: "A high input turns on the lower nMOS. A low input turns on the upper pMOS.",
    recap: "One transistor pulls X up. The other pulls it down. A receiving gate turns the settled voltage into a bit.",
    quiz: [
      ["An input at 0 V turns on the upper device. What will the next gate read at X?",["A high bit","A low bit","An unconnected wire"],0,"The upper device connects X to 3 V. The lower device is off, so X settles high. This is the NOT rule."],
      ["Why can a CMOS gate consume energy even if the settled gate current is tiny?",["Output voltage is always zero","The two switches always stay closed together","Switching charges and discharges capacitance"],2,"Wires and gates have capacitance. Changing their voltage moves charge and costs energy. Real circuits also leak."]
    ],
    terms: [
      ["MOSFET","A field-effect transistor with an insulated gate. A gate-to-source voltage changes conduction through a channel."],
      ["Inverter (logic)","A gate that turns a valid high input into low and a valid low input into high. Also called NOT."]
    ],
    refs: ["cmos","mit"],
    related: 2
  },
  {
    id: 35,
    key: "latch",
    title: "After the trigger goes away",
    intro: "A pulse can be too short to see and still leave a device conducting. The important measurement comes after the trigger ends.",
    sections: [
      ["A switch that sustains itself","A silicon-controlled rectifier, or SCR, has a gate, anode and cathode. Internal positive feedback reinforces conduction. With enough forward current, a gate pulse can start it. Removing the pulse will not normally turn it off. The current must fall below a holding level for long enough.","The current needed to latch immediately after triggering can be higher than the current needed to hold. Here a successful start is assumed. The slider represents the current available afterward. The holding level is 5 mA. In the break setting a switch opens long enough to reset the SCR before reconnecting."],
      ["Read the diagram","Read the three choices as different histories ending with the gate off. The SCR symbol has an extra trigger lead. The small time trace contrasts the brief gate pulse with the later load state. All examples stay virtual."],
      ["Other ways to trigger","A photothyristor can be triggered by light. A TRIAC can conduct in either direction and may release near an alternating-current zero crossing. A unijunction transistor, or UJT, does a different job. At a threshold it can let a capacitor discharge rapidly. Repeated charging and discharge make a relaxation oscillator.","In a relaxation oscillator the delay comes from a slow change, followed by a quick return. A larger timing capacitor takes longer to reach the trigger point at the same charging current. A brief pulse can mark each return, giving a rhythm for a light or a counter."]
    ],
    demo: "Test the trigger",
    goal: "Leave 6 mA flowing after a trigger has ended. Then compare with an interrupted path.",
    hint: "Pick a completed pulse without a break. Six milliamperes exceeds the holding level.",
    recap: "A trigger starts the event. Sustaining it depends on the current available afterward.",
    quiz: [
      ["Which event can clear this latched SCR?",["A sustained drop below its holding current","The end of the initial gate pulse alone","An increase in available load current"],0,"Conduction reinforces itself while enough current flows. A long enough interruption breaks that feedback."],
      ["Which device can use light to start a latched state?",["A plain fixed resistor","A mechanical changeover contact by itself","A photothyristor"],2,"A light pulse can supply the trigger. Sustained conduction still depends on the load current."]
    ],
    terms: [
      ["Thyristor","A semiconductor switching device that can remain conducting after a trigger. A silicon-controlled rectifier is one example."],
      ["Holding current","The minimum current that keeps a particular latched device conducting under given conditions. It may differ from its starting requirement."]
    ],
    refs: ["scr","ujt","semi"],
    related: 42
  },
  {
    id: 36,
    key: "gain",
    title: "An amplifier that checks itself",
    intro: "A quiet sensor produces a small range of voltages. How can we enlarge that range without turning every tiny difference into an all-or-nothing decision?",
    sections: [
      ["Compare two inputs","An integrated circuit, or IC, builds many devices and their connections together. A linear or analog IC can process a continuous range of signals. An operational amplifier, or op-amp, has a plus input and a minus input. By itself it can multiply the difference between them by an enormous factor.","Send a fraction of the output back to the minus input. If the output rises too far the difference shrinks or changes sign, driving it back. With stable negative feedback and room to move, the two input voltages become nearly equal. The two pins are still separate."],
      ["Read the diagram","The triangle points to output X. Follow the upper signal into plus. Follow X back through the feedback resistor to minus and then through 1 kΩ to return. Supply pins are omitted. This model clips at the 0 and 5 V rails."],
      ["What sets the gain?","The lower resistor is 1 kΩ. The signal enters the plus input. The gain is one plus the feedback resistance divided by 1 kΩ. A direct feedback wire gives a voltage follower, useful for isolating a delicate source. A different connection to the minus input can invert changes. Bandwidth, load and supply rails limit real amplifiers."]
    ],
    demo: "Choose a gain",
    goal: "Give a 0.8 V input a gain of four to produce 3.2 V.",
    hint: "Gain already includes one. Choose 3 kΩ of feedback, then try a larger input to see clipping.",
    recap: "Negative feedback sets gain over a usable range. Supply limits still determine where the output clips.",
    quiz: [
      ["A gain of four asks for 8 V from this 5 V model. What appears at X?",["8 V","0 V","5 V"],2,"The demand exceeds the positive rail. A real amplifier may clip below the rail and recover slowly."],
      ["A voltage follower has gain one. Why use it?",["It doubles every voltage","It can shield a delicate source from a load","It needs no energy supply"],1,"A high input resistance disturbs the source less while the powered output drives the load."]
    ],
    terms: [
      ["Operational amplifier","An analog circuit that strongly amplifies the difference between two inputs. Feedback often sets its useful gain."],
      ["Negative feedback","Returning a signal so that a change opposes the error that caused it. Stable negative feedback can hold a gain or voltage near its target."]
    ],
    refs: ["op","semi"],
    related: 51
  },
  {
    id: 37,
    key: "threshold",
    title: "Make a decision near dusk",
    intro: "A garden lamp turns on at dusk. A small change in light turns it back off. How can the same light level lead to different decisions without an error?",
    sections: [
      ["Two ways to decide","A comparator asks which input is higher. Apply the signal to plus and a reference to minus. Our one-threshold rule produces a high output at or above 2.5 V and low below it. This convention settles ties in the simulation. A physical comparator has offset and takes time to switch.","Give the circuit two boundaries. From low, require 3 V to switch high. From high, require a fall to 2 V to switch low. In between, keep the earlier result. This is hysteresis. A little positive feedback can move the reference when the output changes."],
      ["Read the diagram","The line from X goes to plus. The minus input gets the active switching level. The previous-output control chooses the state immediately before this reading. It lets you compare two histories with the same voltage."],
      ["Choose the right circuit","A comparator is designed to switch. An op-amp with negative feedback is usually chosen to reproduce a range. Some comparator outputs can only pull down and require a pull-up resistor. This idealized output drives either rail. With the earlier light sensor, high X indicates darkness."]
    ],
    demo: "Set the switching point",
    goal: "Set X to 2.5 V. Use two thresholds and keep a previous high. Then change the earlier state.",
    hint: "Choose hysteresis. Between 2 and 3 V the previous output determines this one.",
    recap: "Two thresholds give a decision a history. A small disturbance inside the band need not change the output.",
    quiz: [
      ["A low output sees 2.9 V and then 3.1 V in hysteresis mode. When does it go high?",["At the 2.9 V reading","At the 3.1 V reading","Only below 2 V"],1,"A low output waits for the upper boundary. After switching it can remain high as the voltage falls back through 2.9 V."],
      ["Why give a light switch two thresholds?",["To prevent repeated switches near one boundary","To measure twice as many colors","To double the supply voltage"],0,"Small disturbances near the old boundary now fall inside a band in which the previous state is retained."]
    ],
    terms: [
      ["Comparator","A circuit that compares two voltages and produces an output indicating their order."],
      ["Hysteresis","Dependence on the earlier state. A switch with two thresholds can keep its last decision between those thresholds."]
    ],
    refs: ["comp","mit"],
    related: 32
  },
  {
    id: 38,
    key: "supply",
    title: "A steady rail has a cost",
    intro: "An input battery falls as it discharges. A processor still needs a predictable supply. Where does the extra voltage go while the source is fresh?",
    sections: [
      ["Feedback needs room","A linear regulator compares a fraction of its output with a reference. It adjusts a series device to hold the output near a chosen value. Fixed versions set that value internally. Adjustable versions let an external network set it. A reference alone usually cannot power a changing load.","Our regulator needs 0.3 V of headroom above a 3.3 V target. Below that difference it enters dropout. The output starts following the input downward. The model treats this difference as constant. Real dropout can depend on load and temperature."],
      ["Read the diagram","The middle block senses the output rail. The load draws the selected current. The colored strip divides input power into useful load power and heat. We ignore the regulator’s own small operating current."],
      ["Pay for the difference","Multiply the voltage lost in the regulator by the current to estimate its heat. At 5 V in and 100 mA out, the 1.7 V difference costs 170 mW. A switching regulator transfers energy in pulses and can waste less. Both kinds have limits, noise and component requirements."]
    ],
    demo: "Find the headroom",
    goal: "At 100 mA, find the lowest input that still gives a 3.3 V rail.",
    hint: "Add the required 0.3 V headroom to 3.3 V. In a real design allow margin.",
    recap: "A linear regulator trades excess voltage for heat and needs enough input headroom to keep working.",
    quiz: [
      ["The output remains fixed. What happens if the input rises at the same load current?",["More heat in the regulator","Less heat in the regulator","The load automatically gets more current"],0,"A larger voltage difference at the same current increases the power lost. A steady output can hide that cost."],
      ["This 3.3 V model receives 3.4 V. What happens?",["It holds 3.3 V exactly","It produces 3.7 V","It falls out of regulation"],2,"Only 0.1 V of headroom is available. With 0.3 V required the simplified output is 3.1 V."]
    ],
    terms: [
      ["Voltage regulator","A circuit that works to keep its output supply near a chosen value as the input or load changes."],
      ["Dropout voltage","The minimum input-to-output difference a linear regulator needs to maintain its target under specified conditions."]
    ],
    refs: ["reg","ohm"],
    related: 16
  },
  {
    id: 39,
    key: "timer",
    title: "A pulse with a deadline",
    intro: "A clock needs a repeating signal. A camera shutter may need just one pulse. The same kind of timer IC can serve either purpose.",
    sections: [
      ["One event or many","Inside a timer chip called the 555, comparators watch a capacitor, a latch remembers a decision, and a transistor can discharge the capacitor. In one-shot or monostable mode a brief trigger starts a pulse. From zero, the capacitor charges toward the rail. At about two thirds of the rail the output returns low.","That charge takes about 1.10 × R × C. With R in kilohms and C in microfarads the time is in milliseconds. In free-running or astable mode the voltage cycles between roughly one third and two thirds of the rail. The output is high while charging and low while discharging."],
      ["Read the diagram","Time runs left to right. Vcc labels the positive supply. The upper trace is the capacitor voltage. The lower one is the digital output. Free-running mode shows two cycles. One-shot mode shows one trigger and the return to rest. Changing the parts changes the time scale."],
      ["Two paths set the rhythm","In this repeating arrangement the high time is 0.693 × (10 + R) × C and the low time is 0.693 × R × C in the same units. The extra 10 kΩ is in the charging path only. A function generator can also offer a sine, ramp or triangle. An oscillator’s rate can set a tone or a slower sampling clock.","A sawtooth rises gradually and falls quickly, or the other way around. Charging a capacitor with a nearly constant current gives a straight ramp. Reversing that current at each boundary gives a triangle. In the resistor-fed timer above the current changes, so the ramps curve."]
    ],
    demo: "Set the pace",
    goal: "Make one pulse lasting about 220 ms.",
    hint: "Choose one pulse. Try 40 kΩ and 5 µF. Their product is 200 ms, before the factor of about 1.1.",
    recap: "A capacitor, two boundaries and a remembered state can turn a continuous voltage into timed digital pulses.",
    quiz: [
      ["Double C without changing either resistance in repeating mode. What happens to the rate?",["It halves","It doubles","It stays the same"],0,"Both high and low times double. Each cycle lasts twice as long, so half as many fit in one second."],
      ["Why is the repeating high interval longer in this circuit?",["The capacitor vanishes during discharge","The supply doubles on every pulse","Charging includes an extra resistor"],2,"Charging uses both resistors. Discharging uses just the adjustable one between the same two fractional voltage levels."]
    ],
    terms: [
      ["Oscillator","A powered circuit that produces a repeating signal without needing a fresh trigger for every cycle."],
      ["Monostable","A circuit with one stable resting state. A trigger can move it away from rest for a measured time before it returns."]
    ],
    refs: ["timer","dc"],
    related: 42
  },
  {
    id: 40,
    key: "gates",
    title: "Read a gate like a table",
    intro: "Would a warning signal turn on if both sensors agreed? Try all four input pairs and let the table settle the question.",
    sections: [
      ["Read one row at a time","Two switches in series both have to close to light a lamp. Parallel switches let either one complete a path. Diodes can steer signals to make similar decisions, but a forward drop eats into a voltage margin. Transistor gates can restore signals close to the rails and drive the next stage.","Each row of a truth table is a complete case. AND needs two highs. OR accepts either high, including both. Exclusive OR, or XOR, accepts exactly one. A small circle at the output inverts a result, giving NAND, NOR or XNOR. The extra curved line at the input distinguishes XOR from OR."],
      ["Read the diagram","Read A and B on the left. Follow the symbol to Y on the right. A darkened row and a marker identify the active case. All the other rows remain visible for comparison."],
      ["A small circle changes the rule","A triangle without a circle can be a buffer. It preserves the bit while providing fresh drive. Add the circle and it becomes an inverter. With both inputs of NAND tied together you also get an inverter. Networks whose answers depend only on current inputs are called combinational logic. The next lesson uses two rules together."]
    ],
    demo: "Test the rule",
    goal: "Find the gate with exactly one low output, at the pair 11. Select that pair.",
    hint: "Invert the gate that is high only when both inputs are high.",
    recap: "Each row of a truth table is a prediction you can test. A circle on the output reverses that prediction.",
    quiz: [
      ["A warning should be high for 00 and 11 only. Which rule fits?",["OR","NAND","XNOR"],2,"XOR detects disagreement. Inverting it detects agreement, including two lows."],
      ["What does NAND do when both its inputs share the same wire?",["It always outputs 1","It inverts the bit","It produces a clock"],1,"AND of a bit with itself returns the bit. The output circle then inverts it."]
    ],
    terms: [
      ["Truth table","A table showing the output for every combination of input bits. Two inputs give four rows."],
      ["Combinational logic","Logic whose settled outputs depend on present inputs alone. It can choose, compare or add values."]
    ],
    refs: ["digital","cmos"],
    related: 2
  },
  {
    id: 41,
    key: "bus",
    title: "When two chips share a wire",
    intro: "Two chips want to use one path. Before asking what the message means, ask who is allowed to drive the line.",
    sections: [
      ["The third output state","A bus carries a group of related signals. Here we look at just one wire. A three-state buffer can drive low, drive high or disconnect its output electrically. The third state is high impedance, often marked Z. It is permission to let another driver speak. It does not encode a third binary digit.","A disconnected line can float unless a pull-up or pull-down gives it a default. Opposing active drivers can draw excessive current. Real systems arrange an orderly handoff. A multiplexer takes a different approach, using select bits to choose a single input for an output."],
      ["Read the diagram","Each triangle is a buffer with an enable control. A gap marks high impedance. Our two example 5 V receivers need at least 2 V or 3.5 V for high, respectively. Both accept 0 V as low. The values illustrate differing thresholds, not a wiring recommendation."],
      ["Check the receiving end","Transistor-transistor logic (TTL) uses bipolar devices. CMOS families use complementary field-effect devices. Supply and input limits vary by family. Check output guarantees against input requirements, including current, fan-out and timing. A voltage suitable for one family may be ambiguous for another.","Fan-out asks how many inputs a single output can serve. Each adds a little current demand or capacitance. Too many loads can lower the voltage or slow the edge. A result correct at rest can arrive too late for a fast clock."]
    ],
    demo: "Share one wire",
    goal: "Transmit a guaranteed 1 using the 3 V driver without a conflict.",
    hint: "Disable A, enable B and choose the receiver whose high threshold is below 3 V.",
    recap: "A shared wire needs an agreed driver and compatible voltage ranges. A disconnected output promises no bit.",
    quiz: [
      ["Both drivers are disabled and there is no pull resistor. Which bit is guaranteed?",["Always 0","Neither","Always 1"],1,"High impedance leaves the line without a driver. A remaining charge or interference can set its apparent value."],
      ["A TTL-like receiver in this model accepts 2 V or more as high. How much margin does 3 V provide?",["1 V","3 V","5 V"],0,"Subtract the minimum accepted high from the driven voltage. Actual design uses worst-case guarantees at the specified load."]
    ],
    terms: [
      ["Bus","A group of signal paths used to carry related information between parts of a system."],
      ["High impedance","A condition in which an output largely disconnects from the line. Another device can then drive it."]
    ],
    refs: ["tri","mit","digital"],
    related: 3
  },
  {
    id: 42,
    key: "clock",
    title: "When does the bit count?",
    intro: "A sensor changes between two ticks. Which value survives into the next step of the computation?",
    sections: [
      ["Capture one instant","A latch can follow its data input while enabled. A rising-edge D flip-flop takes one sample when the clock moves from low to high. D is the data input. Q is the stored output. This example begins at zero. Change D as often as you want between clock edges.","A real circuit needs D stable for a short setup interval before the edge and a hold interval after it. Violating those limits may leave the circuit briefly undecided, called metastability. A timing diagram helps you check these windows. Our manual clock always waits for stable inputs."],
      ["Read the diagram","The triangle on the register marks a clock input. The counter beside it shares the clock but counts edges regardless of D. Step the clock to build a history. The most recent sample is on the right."],
      ["Use an edge to count","A toggle flip-flop changes on each active edge. It takes two edges to return to its starting value, dividing the clock frequency by two. Two counting bits can cycle through 00, 01, 10 and 11. A decoder can turn a count into one active indicator, or several segments of a display. A decade counter repeats after ten states.","One way to make a toggle is to feed the opposite of Q back to D. If Q is 0, the next edge captures 1. That makes the next D a 0. The value stays put between edges. The clock separates the old answer from the new one."]
    ],
    demo: "Catch the edge",
    goal: "Sample 0 and then 1. Return D to 0 without sending another edge. Leave Q holding 1.",
    hint: "Press the edge button once at 0 and once at 1. Change D back, then leave the clock alone.",
    recap: "Data says what to store. The clock says when. A counter records events even when the data stays unchanged.",
    quiz: [
      ["Five edges arrive at a two-bit counter that started at 00. What remains?",["01","11","10"],0,"After four edges it wraps to 00. The fifth edge makes 01. The separate D register may hold either value."],
      ["D changes twice with no active clock edge. What happens to Q in this model?",["It follows both changes","It must toggle twice","It holds the last sample"],2,"An edge-triggered register stores a new value only at the active edge. The counter also waits for an edge."]
    ],
    terms: [
      ["Flip-flop","A circuit that stores one bit. A rising-edge D flip-flop samples its input as the clock goes from low to high."],
      ["Register","A group of storage elements used to hold bits together. A shift register moves them along one place on a clock event."]
    ],
    refs: ["seq","digital"],
    related: 3
  },
  {
    id: 43,
    key: "board",
    title: "From a drawing to a board",
    intro: "A schematic says which points must connect. A layout tells you where the parts sit. Two holes a finger’s width apart may be the same electrical point.",
    sections: [
      ["Translate nodes to holes","On this solderless breadboard, A through E in a numbered row share one metal strip. F through J share a different strip. The gap separates them. A supply rail along a real board’s edge can be split halfway. Check the pattern with power disconnected. A wire connects two nodes even if the drawing bends.","A schematic uses names such as R1 for a resistor, C1 for a capacitor and U1 for an IC. Match package pins to the same nodes on the board. A dual in-line chip can straddle the gap so its two rows stay separate. A jumper can deliberately cross the gap. Two wires that merely cross above the board remain separate.","For a quick translation, list the connections by node. Here B2 and C2 share the supply node. The loose end of the resistor must share D3’s node. The other LED leg at D5 shares B5’s return. This gives you a way to check the layout without memorizing its shape."],
      ["Read the diagram","In this virtual layout B2 receives 3 V and B5 is return. The 500 Ω resistor starts at C2. The LED spans D3 to D5. Its bar belongs on the return side. Each horizontal shaded strip represents a conductor underneath."],
      ["When connections become permanent","Breadboards let you change your mind. Wire-wrap makes connections around posts. A printed circuit board uses copper tracks and often soldered joints. A joint that fails to wet both surfaces can be intermittent. A bridge of solder can join neighbors unintentionally. The exercise needs no soldering or real parts. For real work, hot tools, fumes and residues call for proper instruction, eye protection, fume extraction and handwashing."]
    ],
    demo: "Place the loose leg",
    goal: "Put the loose leg in the row that feeds the LED and orient the bar so the light comes on.",
    hint: "B3 shares a strip with D3. F3 does not. Current should enter the end opposite the bar.",
    recap: "Layout and schematic describe the same connections in different ways. Match nodes before trusting appearances.",
    quiz: [
      ["A jumper moves from E3 to F3 on this board. What changes?",["It crosses onto an isolated strip","Nothing because the number matches","It joins all the supply rails"],0,"The centre channel breaks the connection. Row numbers alone do not specify a node."],
      ["Why does a two-row chip usually straddle a breadboard gap?",["The gap powers the chip","Every pin should share the same conductor","The opposite pins need separate strips"],2,"The gap separates opposite rows. Bridging it lets each pin land on its own strip for other connections."]
    ],
    terms: [
      ["Breadboard","A reusable board whose connected strips hold parts without solder. The underlying metal determines which holes share a node."],
      ["Schematic","A drawing of electrical relationships using symbols. The distances and bends need not match the physical layout."]
    ],
    refs: ["board","schematic","joint"],
    related: 50
  },
  {
    id: 44,
    key: "repair",
    title: "Two faults that look alike",
    intro: "The middle of a divider reads zero. Is the top disconnected, or did a stray wire bypass the bottom part? A second observation separates those stories.",
    sections: [
      ["Start with a prediction","Start with a known-good expectation. Two 1 kΩ resistors across 3 V should take 1.5 mA. Put the black voltage probe at return. Walking the red probe from supply through X to return should give 3 V, 1.5 V and 0 V. Test the supply before blaming the chip.","An open connection interrupts a path. A short makes a very low resistance path. With the upper resistor open, the lower one holds X low and supply current stops. With the lower resistor bypassed, X is also low but the upper resistor now sees all 3 V. This particular short leaves a resistor in series. A short across a source is dangerous."],
      ["Read the diagram","The image is the intended schematic. A fault, if present, is hidden. The moving probe reads voltage. A separate built-in monitor reports supply current. These boards are simulated, so you can compare all three without risking a real meter."],
      ["Inspect before changing parts","In a physical inspection, disconnect power before moving parts or checking resistance or continuity. Stored energy must be safely removed first. Check orientation, missing jumpers, split rails and neighboring joints. Compare one point at a time with the drawing. A continuity beep alone cannot show that a circuit works under load.","A resistance reading taken with a part still connected can include parallel routes through its neighbors. On an unpowered, safely discharged circuit, compare the diagram with the possible paths before treating that number as the value of just one part."]
    ],
    demo: "Find the fault",
    goal: "Choose a board, measure X and diagnose it. Change boards and see whether the same explanation still fits.",
    hint: "Zero volts with 3 mA means a bypass. Zero volts with no current means a break. The healthy value is halfway up.",
    recap: "One reading may fit two faults. Choose the next measurement to separate them.",
    quiz: [
      ["A solder bridge across the lower resistor gives X = 0 V. Why does supply current rise?",["The supply became 6 V","The upper resistor became an open circuit","Total resistance fell to 1 kΩ"],2,"The bypass removes one 1 kΩ drop. The remaining resistor sees the full 3 V and passes 3 mA."],
      ["A meter in continuity mode beeps across two points on an unpowered, discharged board. What does that establish?",["The whole board is correct","A sufficiently low resistance path exists","The circuit is producing 3 V"],1,"Other parts may provide that path. A continuity check is one observation about connections, not a full operating test."]
    ],
    terms: [
      ["Open circuit","A broken path that prevents steady current in that branch. A voltage may still exist across the gap."],
      ["Short circuit","An unintended very low resistance connection that bypasses the intended path and may cause excessive current."]
    ],
    refs: ["meter","dc","joint"],
    related: 21
  },
  {
    id: 45,
    key: "codes",
    title: "Give a voltage a number",
    intro: "One threshold tells you which side of a boundary you are on. A camera or microphone needs many more levels. Where do the extra bits come from?",
    sections: [
      ["One sample, many bins","An analog-to-digital converter, or ADC, samples a voltage at a chosen instant and assigns it a code. This teaching model splits the interval from 0 V up to 5 V into equal bins. Two bits give four bins. Three bits give eight. Each added bit halves the bin width.","For three bits the width is 5 ÷ 8, or 0.625 V. Count bins starting at zero. A reading of 3.4 V lands in bin five because it lies between 3.125 V and 3.75 V. The binary places worth four and one are on, making 101. This model rounds down and includes the lower edge of each bin."],
      ["Read the diagram","The shaded staircase is the transfer curve. Move right to increase voltage. Move up one step for the next code. The dot follows the selected input. Real converters have offset, nonlinearity and reference errors."],
      ["Two kinds of missing detail","Sampling misses what happens between readings. Quantization loses differences inside a bin. Sampling too slowly can make a fast variation look slow, an effect called aliasing. A filter before sampling can limit that problem. More bits alone cannot recover missed events, a clipped signal or details buried under noise."]
    ],
    demo: "Move between bins",
    goal: "Produce the three-bit code 101 at 3.4 V. Then move the voltage a little without changing the code.",
    hint: "Select three bits and 3.4 V. Try 3.5 V and compare both readings.",
    recap: "A sample selects an instant. A code selects a range of voltages. Each choice can discard information.",
    quiz: [
      ["A flash occurs entirely between samples. What change could help catch it next time?",["More code levels at the same instants","A shorter time between samples","A different spelling of binary"],1,"A faster rate offers more chances to sample the flash. Extra amplitude resolution cannot recover a moment that was never sampled."],
      ["With the same range, what happens to bin width when you add one bit?",["It halves","It doubles","It stays fixed"],0,"One extra bit doubles the available patterns. Dividing the same range among twice as many bins halves each width."]
    ],
    terms: [
      ["ADC","An analog-to-digital converter that assigns a digital code to a sampled signal. A range of input values can share a code."],
      ["Aliasing","Different changing signals producing indistinguishable samples. Limiting input bandwidth and sampling sufficiently often help prevent it."]
    ],
    refs: ["adc","mit"],
    related: 14
  },
  {
    id: 46,
    key: "harvest",
    title: "A window that remembers daylight",
    intro: "A seed tray sits near a window. Should a passing shadow count as night? Build a four-sample record and decide what a program should do with it.",
    sections: [
      ["One measurement at a time","The phototransistor draws more current in stronger light. With a 5 kΩ pull-up, the marked voltage X drops as the light rises. This time the signal enters the comparator’s minus input. A reading below the reference gives a bright bit of 1. We choose 0 at equality. Reversing the inputs changes the meaning of high.","The register accepts one bit only when you record a sample. A new bit enters on the right. The oldest falls off the left after four samples. Every row of four therefore describes a short history, but without knowing the sample times you cannot tell how long the light lasted."],
      ["Read the diagram","Follow the arrows from sensor to comparator to register. A dot means an empty slot. The live bit can change between presses. Only Record a sample advances the stored row. These are simulated readings, with no access to your phone’s camera."],
      ["Which rule would you trust?","A simple program calls the window bright when at least three of the last four bits are 1. This tolerates one shadow. It also responds late to a real change. To learn a rule from examples, you would need records paired with useful outcomes, such as whether a plant actually needed extra light, and separate cases on which to test it.","Try a control case. Four dim samples give 0000. One sudden flash changes the live bit immediately. Recording once gives 0001, which still fails the three-vote test. Two more bright samples change the decision. The sensor, memory and rule are doing three different jobs."]
    ],
    demo: "Record the light",
    goal: "Store 0011, oldest first. Darken the window again without recording. Leave the live bit at 0.",
    hint: "At 2.5 V reference, record twice at 25% light, then twice at 75%. Return to 25% without pressing Record.",
    recap: "A circuit turns light into bits. A program interprets their history. Learning a useful rule also requires evidence about outcomes.",
    quiz: [
      ["The register contains 0011. A bright sample arrives. How will the three-vote rule classify the window?",["Bright, because the new record is 0111","Dim, because 0011 is permanent","Bright, because one sample always wins"],0,"The oldest zero drops out and a one enters. Three ones now meet the written rule. Learning such a rule from examples is the next step."],
      ["Two different voltage sequences give exactly the same four bits. Can you recover the exact voltages from the bits?",["Yes, just count the ones","Yes, by storing the bits longer","No, many voltages share each bit"],2,"Each comparison discards the distance from the threshold. Saving the answers preserves only the distinctions you chose to record."]
    ],
    terms: [
      ["Shift register","A register in which a clock event moves stored bits along and can admit a new bit. It can keep a short history."],
      ["Sensor","A device that turns a physical quantity into a signal. A light sensor may produce a current that a circuit converts into a voltage."]
    ],
    refs: ["transistor","comp","seq"],
    related: 4
  },
  {
    id: 47,
    key: "cell",
    title: "A battery under load",
    intro: "A recorder runs on a fresh battery. Later it wakes up, flashes its display and immediately goes dark. A meter on the disconnected battery still reads 3 V. How can both observations be right?",
    sections: [
      ["A hidden drop","A cell converts chemical energy into electrical work. Two 1.5 V cells in series, facing the same way, give about 3 V with nothing attached. Equal cells in a purpose-built parallel pack can share current. A voltage mismatch can drive current between them. Never join loose cells in parallel or mix types or ages.","Model this 3 V pack as a perfect source with a small resistance inside. A current through that resistance leaves less voltage for the equipment. If 20 mA flows through 10 Ω, the loss is 0.020 × 10, or 0.2 V. The terminals give 2.8 V."],
      ["Read the diagram","The dashed outline is the pack. Its internal resistance stands for several physical effects. X is the positive terminal measured from return. Our simulated recorder draws a chosen current until we take a reading. Below 2.7 V it cannot reliably start."],
      ["How long could it last?","A capacity of 600 mAh means 600 milliamp-hours of charge under specified test conditions. At a steady 20 mA the arithmetic gives 30 hours. That estimate assumes the whole charge is usable. Cold, heavy loads and the recorder’s cutoff can shorten the run. Never short a battery to test it. Only rechargeable cells belong in a compatible charger."]
    ],
    demo: "Watch X sag",
    goal: "Give the recorder 20 mA while keeping X exactly at the 2.7 V startup limit.",
    hint: "The missing 0.3 V must be lost inside the pack. Divide 0.3 V by 0.020 A.",
    recap: "An unloaded voltage tells only part of the story. Internal resistance makes the terminal voltage fall as the load draws more current.",
    quiz: [
      ["The voltage falls by 0.4 V at 20 mA. What resistance explains the drop?",["2 Ω","20 Ω","200 Ω"],1,"Use the change in volts divided by the current in amperes. 0.4 divided by 0.020 gives 20 Ω."],
      ["Why might the recorder fail only when its display wakes up?",["Extra current makes the internal drop larger","A display removes the pack’s internal resistance","A voltmeter measures hours of charge"],0,"The brief extra demand can pull the terminals below the startup voltage even when the resting reading looks fine."]
    ],
    terms: [
      ["Internal resistance","A way to model the voltage lost inside a real source when it supplies current."],
      ["Milliamp-hour","An amount of charge. A steady current of one milliampere transfers one milliamp-hour in an hour."]
    ],
    refs: ["emf","mah","dc"],
    related: 38
  },
  {
    id: 48,
    key: "routes",
    title: "Two ways to reach the lamp",
    intro: "Two people at opposite ends of a garden path can each change a lamp from dark to lit or back again. Neither switch has a permanent “on” position.",
    sections: [
      ["A movable connection","A pole is an independent path a switch controls. A throw is a destination that path can select. A simple single-pole, single-throw switch (SPST) makes or breaks one path. A single-pole, double-throw switch (SPDT) connects a common contact to one of two others. A double-pole switch links two moving contacts mechanically, while their circuits can stay separate.","A push button can be momentary, returning when released. A maintained switch stays put. Real contacts may bounce several times before settling. A machine counting presses needs a way to ignore those extra changes."],
      ["Read the diagram","Start at the long plate of the 3 V source. The left switch sends current toward the upper or lower wire. The right switch chooses which wire reaches the lamp. A circle with a cross is a lamp. The two selected ends must meet along an unbroken route. Try removing one link in the simulation."],
      ["From a line to a cable","A drawn line stands for a connection, whatever twists the real wire takes. Two insulated conductors can share one cable jacket and still make separate paths. A solid conductor holds a bend. Many fine strands flex more easily. A longer or thinner conductor usually has more resistance. A screen around signal wires can reduce unwanted electrical pickup."]
    ],
    demo: "Trace the two travelers",
    goal: "Leave the upper link broken and still light the lamp. Then try changing either switch.",
    hint: "Look for a continuous path from the battery’s long plate through both moving blades and the lamp.",
    recap: "A selector connects one common point to a choice of destinations. A wire can be intact and still be outside the chosen path.",
    quiz: [
      ["Both selectors point up. The upper link is intact. One person changes their switch. What happens?",["The lamp draws twice as much","The lamp stays lit through the lower link","The lamp goes out"],2,"One selector now touches the upper link and the other touches the lower one. Neither route reaches both ends."],
      ["What does the second throw in SPDT provide?",["A second destination for one common contact","Two batteries in series","A second independent moving pole"],0,"The pole is the moving contact. There are two possible destinations."]
    ],
    terms: [
      ["Throw","One destination a switch pole can connect to."],
      ["Contact bounce","Brief unwanted changes as real mechanical contacts settle after a switch moves."]
    ],
    refs: ["switches","wire","schematic"],
    related: 27
  },
  {
    id: 49,
    key: "tune",
    title: "Find one note in a crowd",
    intro: "Imagine testing a receiver with one steady tone at a time. It responds most strongly near one pitch. An inductor and a capacitor can make that preference.",
    sections: [
      ["Two ways to store energy","A capacitor stores energy in an electric field. An inductor stores energy in a magnetic field. As one releases energy the other can take it up. With no fresh energy, resistance gradually turns the motion into heat. A repeating drive can replace the loss.","An inductor offers more opposition to rapid changes. A capacitor offers more opposition to slow ones. Each shifts the timing of voltage relative to current, in opposite directions. In a series circuit the two effects cancel at resonance. The resistance then sets the current."],
      ["Read the diagram","R is resistance, L is inductance and C is capacitance. A 1 V RMS sine drives the three in series. L is 10 millihenries, or 0.010 henry. The graph shows current as we change frequency. The marker shows one chosen test tone. The meter gives the exact peak frequency, even between slider steps."],
      ["Change the preferred note","Multiply L in henries by C in farads. Take the square root and multiply by 2π, about 6.28. This gives the period in seconds. One divided by that period gives the resonance frequency. Quadrupling C halves the frequency. Adding resistance makes the peak lower and less selective. The graph describes a driven series circuit. A different connection can produce a dip instead."]
    ],
    demo: "Tune a receiver",
    goal: "Shift the peak near 800 Hz. Set the generator to 800 Hz and draw more than 19 mA.",
    hint: "Increase capacitance to lower the preferred frequency. Choose the smaller loss so more current can flow.",
    recap: "Timing matters in a changing circuit. At series resonance, the opposite effects of the coil and capacitor cancel and current reaches a maximum.",
    quiz: [
      ["Keeping L fixed, C rises from 1 to 4 µF. What happens to the preferred frequency?",["It doubles","It halves","It stays the same"],1,"Frequency changes with the reciprocal of the square root. Four times the capacitance gives half the frequency."],
      ["What limits current at exact series resonance here?",["The number of points on the graph","The capacitor alone","The series resistance"],2,"The coil and capacitor voltage contributions cancel in the series sum. With a 1 V RMS source and 50 Ω, the peak of the response is 20 mA RMS."]
    ],
    terms: [
      ["RLC circuit","A network with resistance R, inductance L and capacitance C. It can select or reject a range of frequencies."],
      ["Reactance","Opposition to alternating current caused by storing and returning energy in electric or magnetic fields. Measured in ohms."]
    ],
    refs: ["resonance","mutual","induct"],
    related: 26
  },
  {
    id: 50,
    key: "pinout",
    title: "Meet the chip from above",
    intro: "A symbol tells you what a circuit does. A package drawing tells you where to find its connections. Both can describe the very same chip.",
    sections: [
      ["A number with a viewpoint","An integrated circuit contains connected devices on a tiny piece of semiconductor, often called the die. A package protects it and brings selected connections to the outside. A through-hole package has leads that go through holes in a board. Surface-mount packages sit on pads.","Find a top view in the data sheet. A common dual in-line package has two parallel rows of pins and a notch at one end. With the notch up, pin 1 is at upper left. Count down that side, across the bottom, then back up the other side. A bottom view reverses left and right."],
      ["Read the diagram","This fictional eight-pin part contains two independent NAND gates sharing power. A means the first gate and B the second. A1 and A2 are inputs. AY is A’s output. Look for the little circle at the output of the selected gate. Match the connection name to the package, then choose its pin number. The notch stays at the top."],
      ["What else to check","A useful data sheet gives the package drawing, signal names, truth table, recommended supply and input ranges, and timing. Absolute maximum ratings describe stress limits. They are a poor choice for normal operation. Keep unused logic inputs at a defined permitted level according to the manufacturer. Pin assignments differ between parts, even in identical packages."]
    ],
    demo: "Find the output lead",
    goal: "Select gate B and locate its output pin. Trace the two inputs as a cross-check.",
    hint: "Find BY on the right. Start at pin 4 in the lower left corner and count around the bottom.",
    recap: "Signal names link the schematic to the physical package. Check the view, pin-one mark and data sheet before trusting a pin number.",
    quiz: [
      ["Looking down at this part with its notch up, which pin is at upper right?",["8","5","1"],0,"Count down the left side from 1 to 4. Continue up the right side from 5 to 8."],
      ["Two chips fit the same socket. What establishes that their connections agree?",["Their paint color","Their pin descriptions and package drawings","The number of gates alone"],1,"The package size does not tell you which lead carries power or which is an output. Check the exact part and view."]
    ],
    terms: [
      ["Pinout","A map from numbered package connections to electrical functions. Always check which way the diagram faces."],
      ["Die","The tiny piece of semiconductor on which an integrated circuit is built."]
    ],
    refs: ["packages","polarity","tri","digital"],
    related: 43
  },
  {
    id: 51,
    key: "sound",
    title: "Leave space for both halves",
    intro: "A microphone signal moves above and below its resting value. An amplifier powered from 0 and 5 V needs room to reproduce both halves of that motion.",
    sections: [
      ["Move the resting point","Suppose a small signal already swings 0.10 V above and below a reference. An input capacitor can pass those changes while a separate network establishes the resting voltage. We assume the reference is steady and the signal frequency is well inside the amplifier’s usable range.","Send the small changes through a 1 kΩ resistor to an op-amp’s minus input. Hold plus at the reference. A feedback resistor from the output to minus makes the output move in the opposite direction to keep the inputs nearly equal. This time the size of the change is multiplied by the feedback resistance divided by 1 kΩ."],
      ["Read the diagram","The upper trace shows one cycle of input change around its resting line. The lower trace shows output voltage on a 0 to 5 V scale. When the input rises, the output falls. Dashed marks show the selected reference. The two vertical scales differ."],
      ["What the flat part costs","With 10 kΩ of feedback the input’s 0.10 V peak becomes a 1 V peak. A 2.5 V reference centers it safely in this model. Too much gain or a poorly placed reference runs the output into a rail. Turning the volume down afterward leaves the flat part flat. Real devices may need still more room near each rail."]
    ],
    demo: "Shape a microphone signal",
    goal: "Make a full 4 V peak-to-peak output with equal room left at the two rails.",
    hint: "Aim for 2 V in each direction from the center. Compare that with 0.10 V in each direction at the input.",
    recap: "An inverting amplifier reverses changes about its reference. Bias sets the resting point. Gain sets how far the signal tries to move.",
    quiz: [
      ["A 0.10 V upward change enters a stage with a gain of −10. How does the output change if there is room?",["It rises 1 V","It falls 1 V","It falls 10 V"],1,"The magnitude grows by ten. The minus sign reverses its direction."],
      ["Why does lowering the volume after clipping fail to restore a smooth wave?",["A smaller signal has no frequency","The supply voltage is stored in the microphone","Several different peaks became the same flat level"],2,"The missing differences were lost at the rail. A later stage can only scale what it receives."]
    ],
    terms: [
      ["Peak-to-peak voltage","The difference from the lowest to the highest voltage of a waveform. A swing from 0.5 V to 4.5 V is 4 V peak-to-peak."],
      ["Clipping","Flattening of a signal when the output cannot reach the requested value."]
    ],
    refs: ["bias","op","high"],
    related: 45
  },
  {
    id: 52,
    key: "coupler",
    title: "A message across a gap",
    intro: "Imagine sending a signal into a second circuit without a shared wire. An LED and a light detector can face each other inside one package.",
    sections: [
      ["The two returns stay separate","An optocoupler puts a light emitter next to a detector. On the left a driver sets the current in an infrared LED. On the right a phototransistor receives some of the emitted light. The right-hand supply provides the energy for its own load. The two circuits have different return points.","A useful comparison is collector current divided by LED current, expressed as a percentage. A 50% current transfer ratio would give 1 mA in the collector for 2 mA in the LED, provided the load allows it. The ratio varies among devices and with temperature, current and age."],
      ["Read the diagram","The dotted boundary marks the insulating gap. The arrows crossing it represent light. Measure X from the right-hand return only. This receiver has a 3 V supply and a 2 kΩ pull-up. Its low limit is 0.2 V. A receiver in this example requires 0.8 V or less to recognize low and 2 V or more for high."],
      ["A link has limits","For a reliable signal, check the weakest allowed transfer as well as a typical one. Switching takes time. A detector driven deep into saturation may take longer to release. A gap in a drawing never certifies a real installation as safe. The two sides here are only low-voltage simulations."]
    ],
    demo: "Test the weakest link",
    goal: "Use the weaker transfer ratio. Find the smallest whole milliampere setting that still gives a definite low.",
    hint: "X must fall at least 2.2 V. The 2 kΩ pull-up therefore needs 1.1 mA. At 25%, the LED needs four times that current or more.",
    recap: "Light can carry a signal across an insulating gap. The receiver’s supply, load, thresholds and weakest transfer determine whether the signal survives.",
    quiz: [
      ["At 25% transfer, a 4 mA LED drive requests 1 mA in the collector. What is X here?",["1 V","3 V","0 V"],0,"The 2 kΩ resistor loses 2 V. There is 1 V left, inside this receiver’s uncertain region."],
      ["What powers the load on the right?",["A common ground wire","The receiver’s own supply","Charge that crosses the insulation"],1,"The detector responds to light. The current through its resistor comes from its own 3 V source."]
    ],
    terms: [
      ["Optocoupler","An emitter and detector in one package that transfer a signal with light across an electrical separation."],
      ["Current transfer ratio","Collector current divided by emitter LED current in a phototransistor optocoupler under stated conditions, often given as a percentage."]
    ],
    refs: ["coupler","ctr","transistor","mit"],
    related: 41
  }
]
