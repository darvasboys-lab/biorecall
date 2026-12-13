const GUIDES={
  "urea": [
    "Urea cycle",
    "Liver converts toxic ammonia to urea for renal excretion. First two reactions are mitochondrial; remaining three are cytosolic.",
    [
      "Nitrogens: ammonia and aspartate. Carbon: bicarbonate.",
      "CPS I requires N-acetylglutamate. Three ATP are consumed (four high-energy phosphate bonds).",
      "Fumarate links the cycle to TCA; ornithine is regenerated."
    ],
    [
      "OTC deficiency: hyperammonemia with elevated orotic acid.",
      "CPS I deficiency: hyperammonemia without the characteristic orotate elevation of OTC deficiency."
    ],
    [
      "NH₃ + HCO₃⁻ + 2 ATP → carbamoyl phosphate — CPS I",
      "Carbamoyl phosphate + ornithine → citrulline — OTC",
      "Citrulline + aspartate + ATP → argininosuccinate — argininosuccinate synthetase (ATP → AMP)",
      "Argininosuccinate → arginine + fumarate — argininosuccinate lyase",
      "Arginine + H₂O → urea + ornithine — arginase"
    ]
  ],
  "glycolysis": [
    "Glycolysis",
    "Cytosolic conversion of glucose to pyruvate; anaerobic lactate formation regenerates NAD⁺.",
    [
      "Irreversible: hexokinase/glucokinase, PFK-1, pyruvate kinase.",
      "PFK-1 activated by AMP and fructose-2,6-bisphosphate; inhibited by ATP and citrate.",
      "Net 2 ATP and 2 NADH per glucose to pyruvate. ATP produced at phosphoglycerate kinase and pyruvate kinase."
    ],
    [
      "RBCs depend on glycolysis. Pyruvate kinase deficiency can cause hemolytic anemia."
    ]
  ],
  "tca": [
    "Citric acid cycle",
    "Oxidizes acetyl-CoA and regenerates oxaloacetate in mitochondria.",
    [
      "Each turn: 3 NADH, 1 FADH₂, 1 GTP/ATP equivalent, 2 CO₂.",
      "Succinate dehydrogenase is complex II in the inner mitochondrial membrane.",
      "Pyruvate carboxylase replenishes oxaloacetate; the cycle is amphibolic."
    ]
  ],
  "pdh": [
    "Pyruvate dehydrogenase",
    "Irreversible oxidative decarboxylation connects glycolysis with acetyl-CoA metabolism.",
    [
      "Cofactors: TPP, lipoamide, CoA, FAD, NAD⁺.",
      "PDH kinase phosphorylates and inhibits; phosphatase activates."
    ],
    [
      "Thiamine deficiency and PDH defects can contribute to lactic acidosis."
    ]
  ],
  "gluconeogenesis": [
    "Gluconeogenesis",
    "Glucose production mainly in liver and renal cortex from lactate, glycerol and glucogenic amino acids.",
    [
      "Pyruvate carboxylase (biotin) and PEPCK bypass pyruvate kinase.",
      "Fructose-1,6-bisphosphatase and glucose-6-phosphatase bypass PFK-1 and hexokinase.",
      "Two pyruvate require 4 ATP, 2 GTP and 2 NADH."
    ]
  ],
  "glycogen": [
    "Glycogen metabolism",
    "Glucose storage and mobilization in liver and muscle.",
    [
      "UDP-glucose supplies synthesis; glycogenin primes it.",
      "Glycogen synthase makes α-1,4 bonds; branching enzyme makes α-1,6 bonds.",
      "Phosphorylase releases glucose-1-phosphate; debranching enzyme handles branches."
    ],
    [
      "Von Gierke: glucose-6-phosphatase system. Pompe: lysosomal acid α-glucosidase. McArdle: muscle phosphorylase."
    ]
  ],
  "ppp": [
    "Pentose phosphate pathway (HMP shunt)",
    "Cytosolic oxidative and nonoxidative pathway supplying NADPH and pentose phosphates.",
    [
      "G6PD is the key regulatory enzyme; oxidative phase gives 2 NADPH and CO₂.",
      "Transketolase transfers 2-carbon units using TPP; transaldolase transfers 3.",
      "NADPH supports reductive biosynthesis and reduced glutathione."
    ],
    [
      "G6PD deficiency predisposes RBCs to oxidative hemolysis."
    ]
  ],
  "beta": [
    "Fatty acid β-oxidation",
    "Mitochondrial shortening of fatty acyl-CoA by two carbons per round.",
    [
      "Oxidation (FAD), hydration, oxidation (NAD⁺), thiolysis (CoA).",
      "Palmitate gives 8 acetyl-CoA, 7 NADH, 7 FADH₂; modern approximate net yield 106 ATP.",
      "Activation costs 2 ATP equivalents."
    ],
    [
      "MCAD deficiency can cause hypoketotic hypoglycemia during fasting."
    ]
  ],
  "carnitine": [
    "Carnitine shuttle",
    "Transfers long-chain fatty acyl groups across the inner mitochondrial membrane.",
    [
      "CPT I makes acylcarnitine; translocase exchanges acylcarnitine and carnitine; CPT II restores matrix acyl-CoA.",
      "Malonyl-CoA inhibits CPT I."
    ]
  ],
  "ketogenesis": [
    "Ketone body metabolism",
    "Hepatic mitochondrial production of acetoacetate, β-hydroxybutyrate and acetone.",
    [
      "Mitochondrial HMG-CoA synthase is a key regulatory step.",
      "High NADH favors β-hydroxybutyrate. Liver lacks SCOT; RBCs lack mitochondria.",
      "Extrahepatic mitochondria can oxidize ketones."
    ],
    [
      "Increases during fasting and insulin deficiency; diabetic ketoacidosis is a pathological context."
    ]
  ],
  "fas": [
    "Fatty acid synthesis",
    "Cytosolic synthesis of palmitate from acetyl-CoA and malonyl-CoA.",
    [
      "ACC uses biotin and ATP; citrate activates it.",
      "Condensation, reduction, dehydration, reduction; ACP carries acyl intermediates.",
      "Palmitate synthesis uses 14 NADPH."
    ]
  ],
  "cholesterol": [
    "Cholesterol synthesis",
    "Acetyl-CoA → mevalonate → activated isoprenoids → squalene → lanosterol → cholesterol.",
    [
      "HMG-CoA reductase uses NADPH and is inhibited by statins.",
      "Cytosolic HMG-CoA is distinct from mitochondrial ketogenesis.",
      "Cholesterol has 27 carbons; CYP7A1 initiates classic bile acid synthesis."
    ]
  ],
  "heme": [
    "Heme synthesis",
    "Glycine and succinyl-CoA form a porphyrin ring, then ferrous iron is inserted.",
    [
      "ALA synthase requires PLP; first and last three reactions are mitochondrial.",
      "ALA dehydratase produces porphobilinogen; ferrochelatase inserts Fe²⁺."
    ],
    [
      "Lead inhibits ALA dehydratase and ferrochelatase. Acute intermittent porphyria involves hydroxymethylbilane synthase deficiency."
    ]
  ],
  "etc": [
    "Respiratory chain",
    "Electron transfer to oxygen generates a proton gradient that drives ATP synthase.",
    [
      "I and II feed Q; III feeds cytochrome c; IV reduces oxygen.",
      "I, III, IV pump protons; II does not.",
      "Uncouplers dissipate the gradient; rotenone inhibits I, cyanide inhibits IV."
    ]
  ],
  "purines": [
    "Purine metabolism",
    "De novo purines are built on PRPP to IMP; AMP and GMP branch from IMP.",
    [
      "Glutamine-PRPP amidotransferase is a committed step.",
      "AMP branch uses GTP; GMP branch uses ATP.",
      "HGPRT salvages hypoxanthine and guanine; xanthine oxidoreductase produces uric acid."
    ],
    [
      "Lesch–Nyhan: HGPRT deficiency. Allopurinol inhibits xanthine oxidoreductase."
    ]
  ],
  "pyrimidines": [
    "Pyrimidine metabolism",
    "Ring is assembled before attachment to PRPP to form UMP.",
    [
      "Cytosolic CPS II uses glutamine, unlike mitochondrial CPS I.",
      "Orotate + PRPP → OMP → UMP via UMP synthase.",
      "Thymidylate synthase uses methylene-THF to convert dUMP to dTMP."
    ],
    [
      "UMP synthase deficiency causes orotic aciduria without characteristic hyperammonemia. FdUMP inhibits thymidylate synthase."
    ]
  ],
  "tyrosine": [
    "Phenylalanine and tyrosine",
    "PAH converts phenylalanine to tyrosine using BH₄. Degradation gives fumarate and acetoacetate.",
    [
      "Both amino acids are glucogenic and ketogenic.",
      "Tyrosine aminotransferase uses PLP."
    ],
    [
      "PAH deficiency: phenylketonuria. Homogentisate dioxygenase deficiency: alkaptonuria. Fumarylacetoacetate hydrolase deficiency: tyrosinemia type I."
    ]
  ],
  "lipid-class": [
    "Lipid classification",
    "Simple, complex and derived lipid classes.",
    [
      "Simple: triacylglycerols and waxes. Complex: phospholipids and glycolipids. Derived: fatty acids and sterols."
    ]
  ]
};
export function topicKey(c){const aliases={"13:Glycogen metabolism":"glycogen","13:Gluconeogenesis":"gluconeogenesis","15:Urea cycle":"urea","10:Heme synthesis":"heme","11:Respiratory chain":"etc","14:Carnitine shuttle":"carnitine","14:Fatty acid synthesis":"fas","17:Purine metabolism":"purines","17:Pyrimidine metabolism":"pyrimidines","13:Glycolysis":"glycolysis","13:TCA":"tca","13:HMP shunt":"ppp","14:β-oxidation":"beta","14:Ketones":"ketogenesis","14:Synthesis":"fas","14:Cholesterol":"cholesterol","3:Classification":"lipid-class"};return c.pathway||aliases[c.chapter+":"+c.topic]||c.chapter+":"+c.topic}
export function getTopic(c,cards,chapters){const key=topicKey(c),g=GUIDES[key],related=cards.filter(x=>topicKey(x)===key&&x.kind!=="personal"),chapter=chapters.find(x=>x.id===c.chapter),summaries=[],seen=new Set();for(const x of [...related].sort((a,b)=>Number(b.kind==='core-synthesis')-Number(a.kind==='core-synthesis')||Number(!!a.options)-Number(!!b.options))){if(typeof x.a!=="string"||!x.a.trim()||seen.has(x.a))continue;seen.add(x.a);summaries.push(x.a);if(summaries.length>=12)break}const flow=related.find(x=>x.steps?.length>=3);const recon=related.find(x=>x.reconstruction);let steps=g?.[4]||flow?.steps||[];if(!steps.length&&recon){const d=recon.reconstruction;steps=d.enzymes.map((e,i)=>d.nodes[i]+" → "+d.nodes[i+1]+" — "+e)}return {key,title:g?.[0]||c.topic,chapter:chapter?.name||"Biochemistry",pages:chapter?.pages||"",overview:g?.[1]||"",points:g?.[2]||[],clinical:g?.[3]||[],steps,diagram:related.find(x=>x.diagram?.layout==="cycle"&&x.diagram.answerNode==null)?.diagram||null,summaries:g?summaries.slice(0,5):summaries}}
export function assistedConfidence(confidence,readAt,now=Date.now()){return Number.isFinite(readAt)&&now-readAt>=0&&now-readAt<600000?"guessed":confidence}
