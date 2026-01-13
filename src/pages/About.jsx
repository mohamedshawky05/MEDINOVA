import Services from "../Components/Services";
import TestimonialSwiper from "../Components/TestimonialSwiper";
import FindDoctorHero from "../Components/FindDoctorHero";

function About(){
    return(
<>
  <div className="mt-5">
    <Services />
    <TestimonialSwiper />
    <FindDoctorHero />        
  </div>
</>

    )
}
export default About;