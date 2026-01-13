import Appointment from "../Components/Appointment";
import MedicalPackages from "../Components/MedicalPackages";
import TestimonialSwiper from "../Components/TestimonialSwiper";

function Service() {
  return (
    <div className="mt-5">
      <>
        <Appointment />
        <MedicalPackages />
        <TestimonialSwiper />
      </>
    </div>
  );
}
export default Service;
