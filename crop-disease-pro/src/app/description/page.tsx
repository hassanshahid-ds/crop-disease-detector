"use client";

const CLASSES = [
  {
    name: "Potato___Early_blight",
    img: "/potato_early_blight.jpg",
    desc: "Potato Early Blight is caused by the fungus Alternaria solani. It usually begins as small, dark brown spots with concentric rings on the lower, older leaves. As it spreads, the leaves may turn yellow and fall off, reducing the plant’s ability to photosynthesize. Severe infection can cause yield losses, especially in stressed plants or those grown in warm, humid climates."
  },
  {
    name: "Potato___Late_blight",
    img: "/potato_late_blight.jpg",
    desc: "Late Blight is a devastating potato disease caused by Phytophthora infestans. It spreads rapidly in wet and cool weather, producing water-soaked lesions that later turn brown and soft. The disease not only damages leaves but also infects tubers, making them rot. Historically, Late Blight was the cause of the Irish Potato Famine in the 1840s."
  },
  {
    name: "Potato___healthy",
    img: "/potato_healhy.jpg",
    desc: "A healthy potato plant has strong, dark green leaves with no visible lesions, yellowing, or wilting. The leaves are broad and photosynthetically active, helping the plant produce energy for tuber development. Healthy growth ensures higher yield and resistance against stress conditions."
  },
  {
    name: "Tomato_Early_blight",
    img: "/tomato_early_blight.jpeg",
    desc: "Tomato Early Blight is caused by Alternaria solani. It manifests as brown concentric ring spots on older leaves, often surrounded by yellow halos. Infected plants suffer from premature leaf drop, weakening fruit production. Warm temperatures and frequent rainfall accelerate disease development."
  },
  {
    name: "Tomato_Late_blight",
    img: "/tomato_late_blight.jpeg",
    desc: "Late Blight in tomatoes is caused by Phytophthora infestans. It produces large, irregular, dark green to brown patches on leaves and stems, often with a white mold on the underside. Fruits may also become infected, showing greasy-looking spots. It is highly destructive if not controlled quickly."
  },
  {
    name: "Tomato_Leaf_Mold",
    img: "/tomato_leaf_mold.jpeg",
    desc: "Tomato Leaf Mold, caused by the fungus Passalora fulva, is most severe in greenhouses with high humidity. It causes pale-yellow spots on the upper surface of leaves and olive-green to gray mold on the underside. While fruits are rarely infected, severe defoliation can reduce yield."
  },
  {
    name: "Tomato_Septoria_leaf_spot",
    img: "/tomato_septoria_leaf_spot.jpeg",
    desc: "Septoria Leaf Spot is a common tomato disease caused by Septoria lycopersici. It begins as small, circular spots with dark borders and light gray centers. The disease progresses quickly in warm, wet conditions, leading to heavy leaf drop. Though it doesn’t usually infect fruit, it weakens the plant significantly."
  },
  {
    name: "Tomato_healthy",
    img: "/tomato_healthy.jpeg",
    desc: "A healthy tomato plant has lush, deep green leaves with no signs of lesions, spots, or wilting. Healthy plants can produce abundant flowers and fruits with strong resistance to common pests and diseases."
  },
  {
    name: "Wheat_BrownRust",
    img: "/wheat_brownrust.jpg",
    desc: "Wheat Brown Rust, also known as leaf rust, is caused by Puccinia recondita. It appears as small, round to oval, reddish-brown pustules on leaves. Heavy infections cause leaves to wither early, reducing grain size and yield. It thrives in warm, moist climates."
  },
  {
    name: "Wheat_Healthy",
    img: "/wheat_healthy.jpeg",
    desc: "Healthy wheat leaves appear green, upright, and free of pustules or lesions. Strong growth allows for better grain filling and resistance against environmental stresses and pathogens."
  },
  {
    name: "Wheat_YellowRust",
    img: "/wheat_yellowrust.jpg",
    desc: "Yellow Rust, also called Stripe Rust, is caused by Puccinia striiformis. It creates yellow-orange pustules that align in long stripes along leaf veins. The disease weakens photosynthesis, leading to shriveled grains and significant yield losses if untreated."
  },
  {
    name: "maize_Common_Rust",
    img: "/maize_common rust.jpeg",
    desc: "Common Rust in maize is caused by Puccinia sorghi. It produces reddish-brown pustules scattered across both leaf surfaces. Under favorable conditions, pustules merge to form large dead patches, reducing the plant’s ability to absorb sunlight."
  },
  {
    name: "maize_Gray_Leaf_Spot",
    img: "/maize_Gray_leaf_spot.jpeg",
    desc: "Gray Leaf Spot, caused by Cercospora zeae-maydis, shows up as narrow rectangular gray or tan lesions. Severe infections cause large areas of leaf tissue to die, reducing photosynthesis and grain yield."
  },
  {
    name: "maize_Healthy",
    img: "/maize_healthy.jpeg",
    desc: "Healthy maize leaves are green and free of pustules, streaks, or necrotic patches. Healthy growth promotes strong ear formation and high grain yield."
  },
  {
    name: "mize_blight",
    img: "/maize_blight.jpeg",
    desc: "Maize Blight (Northern Corn Leaf Blight), caused by Exserohilum turcicum, produces long, cigar-shaped gray-green lesions. Over time, lesions enlarge and coalesce, killing large portions of leaf tissue."
  },
  {
    name: "rice_bacterial_leaf_blight",
    img: "/rice_bectarial_leaf_blight.jpeg",
    desc: "Rice Bacterial Leaf Blight, caused by Xanthomonas oryzae, begins with water-soaked stripes at leaf tips and edges. Infected leaves gradually turn yellow and dry up. It spreads easily in irrigated fields, severely reducing yield."
  },
  {
    name: "rice_brown_spot",
    img: "/rice_brown_leaf_spot.jpeg",
    desc: "Rice Brown Spot is caused by Bipolaris oryzae. It produces small, circular to oval, brown lesions with gray centers. Severe infection leads to poor grain filling and low-quality rice. It thrives in nutrient-deficient soils."
  },
  {
    name: "rice_healthy",
    img: "/rice_healthy.jpeg",
    desc: "Healthy rice plants display vibrant green leaves without lesions or discoloration. Properly managed fields resist common fungal and bacterial infections more effectively."
  },
  {
    name: "rice_leaf_blast",
    img: "/rice_leaf_blast.jpeg",
    desc: "Rice Leaf Blast, caused by Magnaporthe oryzae, is one of the most destructive rice diseases. It produces spindle-shaped lesions with brown margins and gray centers. Under severe outbreaks, the disease can cause entire leaves and panicles to die."
  },
  {
    name: "rice_leaf_scald",
    img: "/rice_leaf_scald.jpeg",
    desc: "Rice Leaf Scald, caused by Microdochium oryzae, produces large, elliptical, purple-brown lesions with a pale center. It usually develops late in the growing season but can still weaken the crop significantly."
  },
  {
    name: "rice_narrow_brown_spot",
    img: "/rice_narrow_brown_spot.jpeg",
    desc: "Rice Narrow Brown Spot, caused by Cercospora janseana, shows up as narrow brown streaks parallel to leaf veins. Severe infection can weaken the plant and reduce yield, especially in high humidity conditions."
  }
];

export default function DescriptionPage() {
  return (
    <div className="relative min-h-screen">
      {/* 🔹 Background with blur */}
      <div
        className="absolute inset-0 bg-cover bg-center blur-sm"
        style={{ backgroundImage: "url('/background.jpg')" }}
      ></div>

      {/* 🔹 Overlay */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>

      {/* 🔹 Content */}
      <div className="relative z-10 p-10">
        <h1 className="text-4xl font-extrabold text-green-800 text-center mb-10 drop-shadow-lg">
          🌿 Crop Disease Descriptions
        </h1>

        <div className="grid md:grid-cols-3 gap-8">
          {CLASSES.map((c) => (
            <div
              key={c.name}
              className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg p-5 hover:scale-105 hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={c.img}
                alt={c.name}
                className="w-full h-44 object-cover rounded-lg"
              />
              <h2 className="mt-4 font-bold text-xl text-green-700">
                {c.name.replace(/_/g, " ")}
              </h2>
              <p className="text-gray-700 mt-2 text-sm leading-relaxed">
                {c.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
