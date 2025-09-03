import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Breadcrumb from "@/components/breadcrumb"
import { MapPin, Users, Target, Award, Heart, Lightbulb } from "lucide-react"
import Image from "next/image"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Karnal Connect - your comprehensive local platform connecting businesses, tourism, real estate, and community.",
}

export default function AboutPage() {
  const stats = [
    { label: "Local Businesses", value: "500+", icon: MapPin },
    { label: "Happy Users", value: "10,000+", icon: Users },
    { label: "Tourist Attractions", value: "50+", icon: Target },
    { label: "Years of Service", value: "3+", icon: Award },
  ]

  const values = [
    {
      title: "Community First",
      description:
        "We believe in strengthening local communities by connecting people with businesses and services they need.",
      icon: Heart,
    },
    {
      title: "Innovation",
      description: "We continuously innovate to provide the best digital platform for local discovery and engagement.",
      icon: Lightbulb,
    },
    {
      title: "Trust & Quality",
      description: "We maintain high standards and build trust through verified listings and authentic reviews.",
      icon: Award,
    },
  ]

  const team = [
    {
      name: "Rajesh Kumar",
      role: "Founder & CEO",
      image: "/placeholder.svg?height=300&width=300&text=Rajesh+Kumar",
      description: "Passionate about connecting local communities and promoting Mohali's growth.",
    },
    {
      name: "Priya Sharma",
      role: "Head of Operations",
      image: "/placeholder.svg?height=300&width=300&text=Priya+Sharma",
      description: "Ensures smooth operations and maintains quality standards across the platform.",
    },
    {
      name: "Amit Singh",
      role: "Technology Lead",
      image: "/placeholder.svg?height=300&width=300&text=Amit+Singh",
      description: "Leads our technical team in building innovative solutions for local businesses.",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <Breadcrumb items={[{ label: "About Us" }]} />

      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">About Karnal</h1>
        <p className="text-muted-foreground mb-4">
        Karnal is a prominent city in Haryana, India, known for its agricultural excellence, modern infrastructure, and growing urban lifestyle. Positioned between Delhi and Chandigarh on NH-44, Karnal is often called the “Rice Bowl of India” due to its contribution to rice production and agri-based industries.

The city is a hub for education and research, especially in the field of agriculture and dairy. It is home to institutions like the National Dairy Research Institute (NDRI) and Central Soil Salinity Research Institute (CSSRI), making it a center of innovation in food and farming technologies.

Karnal offers a blend of urban comfort and natural beauty. From well-planned residential sectors and top-tier schools to hospitals, shopping centers, and recreational spaces, the city caters to both families and professionals. Local cuisine, diverse communities, and seasonal festivals add to its cultural richness.

Now part of India’s Smart City Mission, Karnal is evolving with better roads, digital services, and green development. Whether you’re looking to live, work, or invest, Karnal provides excellent connectivity, a supportive ecosystem, and a peaceful lifestyle — making it one of the fastest-growing cities in North India.

</p>
      </div>


  

      {/* Mission and Vision */}
      <section className="mb-16">
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">A Growing Urban Hub with Green Roots</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
            Karnal, located in the heart of Haryana, is one of North India’s rapidly developing cities. Known for its clean environment, planned sectors, and excellent road connectivity, Karnal is blending modern urban living with its agricultural strengths. As part of the Delhi-Chandigarh industrial corridor, the city is emerging as a key location for smart development and residential growth. </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Smart City with a Vision for Tomorrow</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
               With its selection under India’s Smart Cities Mission, Karnal is transforming into a tech-forward, citizen-centric urban space. From digital governance and eco-friendly infrastructure to advanced education and healthcare institutions like NDRI and Kalpana Chawla Medical College, Karnal is building a future-ready identity — all while retaining its warm Haryanvi culture and lifestyle.

 </p>
            </CardContent>
          </Card>
        </div>
      </section>

    
      {/* Story */}
      <section className="mb-16">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Karnal: The Historical and Modern Gateway of Haryana </CardTitle>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <p className="text-muted-foreground mb-4">
              Karnal, located in the state of Haryana, India, is a city steeped in history, culture, and rapid modernization. Often referred to as the “Rice Bowl of India” due to its agricultural prominence, Karnal has evolved from a historic battlefield to a key urban and economic center. Strategically situated on National Highway 44 (formerly NH-1), it lies approximately midway between Delhi and Chandigarh, making it a vital link for transportation and commerce.

The city traces its origins to ancient times and is believed to have been founded by Karna, the great warrior from the Indian epic Mahabharata, which is also how it gets its name. This legendary connection lends the city a sense of mythological and historical importance. During the Mughal period, Karnal gained prominence as a military outpost, and later, it was the site of the historic Battle of Karnal in 1739, where the Persian ruler Nadir Shah defeated the Mughal emperor Muhammad Shah.

In modern times, Karnal has developed into a prominent center for agriculture and education. It is internationally known for institutions like the National Dairy Research Institute (NDRI), which is a leader in dairy education and research. Other major institutions like the Central Soil Salinity Research Institute (CSSRI) and Karnal Agricultural University make the city an important hub for agritech and food sciences.

Karnal’s economy is primarily driven by agriculture, agro-based industries, and small-scale manufacturing. The city is famous for its high-quality basmati rice, which is exported globally. In recent years, Karnal has also seen growth in real estate, healthcare, retail, and service sectors, giving it a balanced urban-rural character.

Culturally, Karnal embraces a blend of tradition and modernity. The city celebrates festivals like Diwali, Holi, Teej, and Baisakhi with vibrant enthusiasm. Local cuisine, which includes delicacies like stuffed parathas, kadhi-chawal, and traditional sweets, reflects the rich culinary heritage of the region. The city also boasts religious and historical sites such as Karna Lake, Cantonment Church Tower, and Kalandar Shah’s Tomb, which attract tourists and devotees alike.

Infrastructure-wise, Karnal is witnessing consistent development. It has well-planned residential sectors, shopping complexes, hospitals, and educational institutions. The Smart City Mission has also added to its modernization through improved roads, digital services, and waste management systems. Plans for upcoming industrial zones and better transport connectivity are further accelerating its growth.

With its strategic location, historical legacy, agricultural dominance, and expanding urban facilities, Karnal stands out as a city of opportunity and heritage. Whether you're a tourist, entrepreneur, student, or local resident, Karnal offers a harmonious blend of past glory and future promise.


            </p>
          </CardContent>
        </Card>
      </section>

      {/*Contact CTA */}
      <section className="bg-primary/5 rounded-lg p-8 text-center">
        <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
        <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
          Have questions about our platform? Want to partner with us? We'd love to hear from you.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
          >
            Contact Us
          </a>
          <a
            href="/businesses"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
          >
            List Your Business
          </a>
        </div>
      </section>
    </div>
  )
}
