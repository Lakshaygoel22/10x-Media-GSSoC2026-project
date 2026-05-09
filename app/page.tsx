import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Results from "@/components/Results";
import Testimonials from "@/components/Testimonials";
import Booking from "@/components/Booking";
import AuthSection from "@/components/AuthSection";
import Payment from "@/components/Payment";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <div className="w-full flex flex-col">
            <Hero />
            <About />
            <Services />
            <Results />
            <Testimonials />
            <Booking />
            <AuthSection />
            <Payment />
            <Contact />
        </div>
    );
}
