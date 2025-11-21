import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Globe, FileText, Mail, Home, LayoutDashboard, Users, TrendingUp, BookOpen } from "lucide-react";
import heroImage from "@/assets/hero-creative.jpg";
import creativeHandsImage from "@/assets/creative-hands.jpg";
import testimonialMaria from "@/assets/testimonial-maria.jpg";
import testimonialJavier from "@/assets/testimonial-javier.jpg";
import testimonialLaura from "@/assets/testimonial-laura.jpg";
import galleryPhotographer from "@/assets/gallery-photographer-new.jpg";
import galleryCeramist from "@/assets/gallery-ceramist.jpg";
import galleryDesigner from "@/assets/gallery-designer.jpg";
import galleryJeweler from "@/assets/gallery-jeweler.jpg";
import galleryPainter from "@/assets/gallery-painter.jpg";
import galleryIllustrator from "@/assets/gallery-illustrator.jpg";
import Footer from "@/components/Footer";
import { DemoTour } from "@/components/DemoTour";
import { ChatAssistant } from "@/components/ChatAssistant";
import logoDeslia from "@/assets/logo-deslia.png";
const Index = () => {
  const navigate = useNavigate();
  return <div className="min-h-screen bg-cream-bg">
      {/* Header Navigation */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-terracota/20 shadow-soft sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-24">
            <img 
              src={logoDeslia} 
              alt="DesLIA Logo" 
              className="h-14 w-auto object-contain"
            />
            <nav className="hidden md:flex items-center gap-10">
              <a href="/" className="text-lg font-medium text-charcoal hover:text-primary transition-colors" style={{
              fontWeight: 500
            }}>
                Inicio
              </a>
              <a href="/about" className="text-lg font-medium text-charcoal hover:text-primary transition-colors" style={{
              fontWeight: 500
            }}>
                Quiénes Somos
              </a>
              <a href="/contact" className="text-lg font-medium text-charcoal hover:text-primary transition-colors" style={{
              fontWeight: 500
            }}>
                Contacto
              </a>
              <a href="/blog" className="text-lg font-medium text-charcoal hover:text-primary transition-colors" style={{
              fontWeight: 500
            }}>
                Blog
              </a>
              <Button onClick={() => navigate("/auth")} size="lg" className="font-medium text-base px-8 shadow-card">
                Comenzar Gratis
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section relative container mx-auto px-4 pt-32 pb-40 my-16 rounded-editorial overflow-hidden shadow-warm" style={{
      backgroundImage: `url(${heroImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center"
    }}>
        <div className="absolute inset-0" style={{
        background: "rgba(255, 240, 230, 0.25)",
        backdropFilter: "blur(2px)"
      }}></div>
        <div className="relative text-center max-w-5xl mx-auto z-10 animate-fade-in">
          <div className="inline-block mb-12">
            <span className="px-8 py-3 bg-charcoal/90 text-white rounded-full text-sm font-light shadow-card backdrop-blur-sm">
              ✨ Plataforma todo-en-uno para creativos
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading mb-12 leading-tight" style={{
          fontWeight: 700,
          letterSpacing: '-0.02em'
        }}>
            <span className="text-charcoal block mb-4">Digitaliza tu negocio</span>
            <span className="text-primary block">creativo en minutos</span>
          </h1>

          <p className="text-xl md:text-2xl text-charcoal/80 mb-14 max-w-3xl mx-auto font-light leading-relaxed">
            DesLIA te acompaña a crear tu identidad digital, gestionar clientes, facturar y crecer con guía personalizada asistida por IA.
          </p>

          <div className="flex gap-6 justify-center flex-wrap mb-12">
            <Button onClick={() => navigate("/auth")} size="lg" className="text-lg px-12 py-7 font-medium shadow-warm hover:shadow-hover">
              Comenzar Gratis
            </Button>
            <Button onClick={() => navigate("/dashboard")} variant="outline" size="lg" className="text-lg px-12 py-7 font-medium">
              Ver Demo
            </Button>
          </div>

          <div className="bg-cream-bg/95 backdrop-blur-sm rounded-2xl px-8 py-6 max-w-3xl mx-auto shadow-soft">
            <p className="italic font-light leading-relaxed" style={{
            color: '#3A3A3A',
            fontSize: '18px',
            lineHeight: '1.6',
            textShadow: '0 1px 2px rgba(0, 0, 0, 0.04)'
          }}>
              "Desde que uso DesLIA, gestionar mi negocio creativo es tan natural como dar forma a la arcilla"
              <br />
              <span className="font-normal not-italic" style={{
              fontWeight: 400
            }}>— María, Ceramista</span>
            </p>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section container mx-auto px-4 py-24 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary mb-4">Casos de Éxito Reales</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Creativos como tú ya están transformando su negocio con DesLIA
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-primary/10 hover:border-primary/30 transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center gap-4 mb-6">
              <img src={testimonialMaria} alt="María González - Ceramista" className="w-20 h-20 rounded-full object-cover border-4 border-primary/20" />
              <div>
                <h4 className="font-heading font-bold text-xl text-foreground">María González</h4>
                <p className="text-secondary font-semibold">Ceramista · Madrid</p>
              </div>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed italic mb-4">
              "Desde que uso DesLIA, gestionar mi negocio creativo es tan natural como dar forma a la arcilla. En 2
              semanas emití 15 facturas y gané 3 clientes nuevos."
            </p>
            <div className="flex gap-1 text-secondary text-2xl">★★★★★</div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-secondary/10 hover:border-secondary/30 transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center gap-4 mb-6">
              <img src={testimonialJavier} alt="Javier Ruiz - Fotógrafo" className="w-20 h-20 rounded-full object-cover border-4 border-secondary/20" />
              <div>
                <h4 className="font-heading font-bold text-xl text-foreground">Javier Ruiz</h4>
                <p className="text-primary font-semibold">Fotógrafo · Barcelona</p>
              </div>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed italic mb-4">
              "Mi web profesional lista en 8 minutos. Los clientes me encuentran en Google y la facturación automática
              me ahorra 10 horas al mes."
            </p>
            <div className="flex gap-1 text-secondary text-2xl">★★★★★</div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-xl border-2 border-primary/10 hover:border-primary/30 transition-all duration-300 hover:-translate-y-2">
            <div className="flex items-center gap-4 mb-6">
              <img src={testimonialLaura} alt="Laura Martín - Diseñadora" className="w-20 h-20 rounded-full object-cover border-4 border-primary/20" />
              <div>
                <h4 className="font-heading font-bold text-xl text-foreground">Laura Martín</h4>
                <p className="text-secondary font-semibold">Diseñadora · Valencia</p>
              </div>
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed italic mb-4">
              "DesLIA me ayudó a profesionalizar mi estudio. Ahora tengo cliente CRM, facturación digital y presencia
              online. Todo en una plataforma."
            </p>
            <div className="flex gap-1 text-secondary text-2xl">★★★★★</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-32">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6" style={{
          letterSpacing: '-0.02em'
        }}>
            Todo lo que necesitas para brillar
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light leading-relaxed">
            Herramientas diseñadas específicamente para creativos como tú
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {/* Crea tu Web */}
          <div onClick={() => navigate('/mi-web')} className="group bg-white hover:bg-cream-warm p-10 rounded-3xl shadow-card border border-terracota-light/30 hover:shadow-hover hover:-translate-y-3 transition-all duration-500 cursor-pointer">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <Globe className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Crea tu Web</h3>
            <p className="text-muted-foreground leading-relaxed text-base font-light">
              Crea tu sitio profesional en minutos con IA. Incluye textos legales RGPD generados automáticamente.
            </p>
          </div>

          {/* Gestión Comercial */}
          <div onClick={() => navigate('/clientes')} className="group bg-white hover:bg-cream-warm p-10 rounded-3xl shadow-card border border-terracota-light/30 hover:shadow-hover hover:-translate-y-3 transition-all duration-500 cursor-pointer">
            <div className="bg-gradient-to-br from-terracota/20 to-terracota/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <Users className="h-8 w-8 text-terracota" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Gestión Comercial</h3>
            <p className="text-muted-foreground leading-relaxed text-base font-light">
              Organiza clientes, pedidos y proyectos en un solo lugar con fichas completas.
            </p>
          </div>

          {/* Facturación */}
          <div onClick={() => navigate('/facturacion')} className="group bg-white hover:bg-cream-warm p-10 rounded-3xl shadow-card border border-terracota-light/30 hover:shadow-hover hover:-translate-y-3 transition-all duration-500 cursor-pointer">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Facturación</h3>
            <p className="text-muted-foreground leading-relaxed text-base font-light">
              Genera presupuestos y facturas profesionales con IVA y retenciones según la normativa española.
            </p>
          </div>

          {/* Marketing IA */}
          <div onClick={() => navigate('/marketing-ia')} className="group bg-white hover:bg-cream-warm p-10 rounded-3xl shadow-card border border-terracota-light/30 hover:shadow-hover hover:-translate-y-3 transition-all duration-500 cursor-pointer">
            <div className="bg-gradient-to-br from-terracota/20 to-terracota/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <TrendingUp className="h-8 w-8 text-terracota" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Marketing IA</h3>
            <p className="text-muted-foreground leading-relaxed text-base font-light">
              Ideas de contenido, copy y calendario automático para redes sociales.
            </p>
          </div>

          {/* Newsletter IA */}
          <div onClick={() => navigate('/newsletter-ia')} className="group bg-white hover:bg-cream-warm p-10 rounded-3xl shadow-card border border-terracota-light/30 hover:shadow-hover hover:-translate-y-3 transition-all duration-500 cursor-pointer">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Newsletter IA</h3>
            <p className="text-muted-foreground leading-relaxed text-base font-light">
              Crea correos profesionales y campañas automáticas con inteligencia artificial.
            </p>
          </div>

          {/* Galería */}
          <div onClick={() => navigate('/gallery-admin')} className="group bg-white hover:bg-cream-warm p-10 rounded-3xl shadow-card border border-terracota-light/30 hover:shadow-hover hover:-translate-y-3 transition-all duration-500 cursor-pointer">
            <div className="bg-gradient-to-br from-terracota/20 to-terracota/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <Home className="h-8 w-8 text-terracota" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Galería</h3>
            <p className="text-muted-foreground leading-relaxed text-base font-light">
              Inspírate con referencias, moodboards y recursos visuales para tus proyectos creativos.
            </p>
          </div>

          {/* Formación Práctica */}
          <div onClick={() => navigate('/formacion')} className="group bg-white hover:bg-cream-warm p-10 rounded-3xl shadow-card border border-terracota-light/30 hover:shadow-hover hover:-translate-y-3 transition-all duration-500 cursor-pointer">
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Formación Práctica</h3>
            <p className="text-muted-foreground leading-relaxed text-base font-light">
              Cápsulas breves de SEO, precios, estrategia, ventas y redes.
            </p>
          </div>

          {/* Dashboard 360º */}
          <div onClick={() => navigate('/dashboard')} className="group bg-white hover:bg-cream-warm p-10 rounded-3xl shadow-card border border-terracota-light/30 hover:shadow-hover hover:-translate-y-3 transition-all duration-500 cursor-pointer">
            <div className="bg-gradient-to-br from-terracota/20 to-terracota/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
              <LayoutDashboard className="h-8 w-8 text-terracota" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-foreground mb-4">Dashboard 360º</h3>
            <p className="text-muted-foreground leading-relaxed text-base font-light">
              Consulta KPIs, ingresos y progreso de tu estudio creativo en tiempo real.
            </p>
          </div>
        </div>
      </section>

      {/* Creative Gallery Section - Editable */}
      <section className="gallery-section container mx-auto px-4 py-32 bg-gradient-to-b from-cream-warm/50 to-transparent">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-6" style={{
          letterSpacing: '-0.02em'
        }}>
            Personas que crean, transforman y comparten su talento
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-light leading-relaxed">
            Inspiración de quienes ya están digitalizando su arte con DesLIA
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Tarjeta 1 - Fotógrafa */}
          <div className="bg-white rounded-3xl shadow-card hover:shadow-hover transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <img src={galleryPhotographer} alt="Fotógrafa profesional" className="w-full h-96 object-cover" />
            <div className="p-8 border-t border-terracota-light/30">
              <p className="text-primary font-bold text-2xl mb-2">Fotógrafa</p>
              <p className="text-sm text-terracota font-semibold mb-2">Fotografía</p>
              <p className="text-sm text-muted-foreground font-light">Capturando momentos únicos</p>
            </div>
          </div>

          {/* Tarjeta 2 - Ceramista */}
          <div className="bg-white rounded-3xl shadow-card hover:shadow-hover transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <img src={galleryCeramist} alt="Ceramista creando piezas únicas" className="w-full h-96 object-cover" />
            <div className="p-8 border-t border-terracota-light/30">
              <p className="text-primary font-bold text-2xl mb-2">Ceramista</p>
              <p className="text-sm text-terracota font-semibold mb-2">Cerámica</p>
              <p className="text-sm text-muted-foreground font-light">Creando piezas únicas</p>
            </div>
          </div>

          {/* Tarjeta 3 - Diseñadora */}
          <div className="bg-white rounded-3xl shadow-card hover:shadow-hover transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <img src={galleryDesigner} alt="Diseñadora creando prendas" className="w-full h-96 object-cover" />
            <div className="p-8 border-t border-terracota-light/30">
              <p className="text-primary font-bold text-2xl mb-2">Diseñadora</p>
              <p className="text-sm text-terracota font-semibold mb-2">Diseño de Moda</p>
              <p className="text-sm text-muted-foreground font-light">Creando prendas únicas</p>
            </div>
          </div>

          {/* Tarjeta 4 - Joyera/o */}
          <div className="bg-white rounded-3xl shadow-card hover:shadow-hover transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <img src={galleryJeweler} alt="Joyero creando artesanía" className="w-full h-96 object-cover" />
            <div className="p-8 border-t border-terracota-light/30">
              <p className="text-primary font-bold text-2xl mb-2">Joyero</p>
              <p className="text-sm text-terracota font-semibold mb-2">Joyería</p>
              <p className="text-sm text-muted-foreground font-light">Creando artesanía</p>
            </div>
          </div>

          {/* Tarjeta 5 - Pintor */}
          <div className="bg-white rounded-3xl shadow-card hover:shadow-hover transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <img src={galleryPainter} alt="Pintor expresando en colores" className="w-full h-96 object-cover" />
            <div className="p-8 border-t border-terracota-light/30">
              <p className="text-primary font-bold text-2xl mb-2">Pintor</p>
              <p className="text-sm text-terracota font-semibold mb-2">Pintura</p>
              <p className="text-sm text-muted-foreground font-light">Expresión en colores</p>
            </div>
          </div>

          {/* Tarjeta 6 - Ilustrador */}
          <div className="bg-white rounded-3xl shadow-card hover:shadow-hover transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <img src={galleryIllustrator} alt="Ilustrador digital creando arte" className="w-full h-96 object-cover" />
            <div className="p-8 border-t border-terracota-light/30">
              <p className="text-primary font-bold text-2xl mb-2">Ilustrador</p>
              <p className="text-sm text-terracota font-semibold mb-2">Diseño Digital</p>
              <p className="text-sm text-muted-foreground font-light">Creando arte digital</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section container mx-auto px-4 py-32">
        <div className="relative bg-gradient-to-br from-primary to-terracota rounded-3xl p-20 text-center shadow-warm overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url(${creativeHandsImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}></div>

          <div className="relative z-10">
            <h2 className="text-5xl md:text-6xl font-heading font-bold text-white mb-8 leading-tight" style={{
            letterSpacing: '-0.02em'
          }}>
              Empieza hoy tu transformación digital
            </h2>
            <p className="text-white/95 text-2xl mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Únete a cientos de artistas, ceramistas, diseñadoras y creativas que ya gestionan su negocio con DesLIA
            </p>
            <Button onClick={() => navigate("/auth")} size="lg" className="bg-white hover:bg-cream-warm text-primary text-2xl px-16 py-8 font-bold shadow-2xl transition-all duration-500 hover:scale-105 rounded-2xl">
              Crear mi cuenta gratis
            </Button>
            <p className="text-white/90 text-base mt-8 font-light">Sin tarjeta de crédito · Sin compromiso · Gratis para siempre</p>
          </div>
        </div>
      </section>

      <Footer />
      <DemoTour page="home" />
      <ChatAssistant />
    </div>;
};
export default Index;