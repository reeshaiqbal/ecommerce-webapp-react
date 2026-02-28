import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import NewsletterBox from "../components/NewsletterBox";

const About = () => {
  return (
    <div className="px-6 md:px-20">
      {/* Section Header */}
      <div className="text-3xl text-center pt-8 border-t border-gray-300">
        <Title text1={"ABOUT"} text2={"US"} />
      </div>

      {/* About Content */}
      <div className="my-12 flex flex-col md:flex-row items-center gap-12">
        <img
          className="w-full md:max-w-[450px] rounded-lg shadow-lg"
          src={assets.about_img}
          alt="About Us"
        />
       <div className="flex flex-col justify-center gap-4 md:w-2/4 text-gray-700">
  <p>
    Welcome to <b>Forever</b>, where style meets timeless fashion. We bring you
    thoughtfully designed collections inspired by top clothing brands like
    <b> Zara, H&M, and Uniqlo</b>, crafted to elevate your wardrobe.
  </p>
  <b className="text-gray-800 text-lg">Our Mission</b>
  <p>
    Our mission is to provide high-quality apparel that combines comfort,
    trendiness, and lasting style. Each product is carefully selected to ensure
    you look confident and fashionable every day.
  </p>
  <p>
    From everyday essentials to statement pieces, we strive to deliver the
    latest trends with an exceptional shopping experience for all our customers.
  </p>
</div>
      </div>

      {/* Why Choose Us */}
      <div className="text-2xl py-6 text-center">
        <Title text1={"WHY"} text2={"CHOOSE US"} />
      </div>
      <div className="flex flex-col md:flex-row gap-6 mb-20">
        <div className="border rounded-lg px-8 md:px-12 py-6 flex flex-col gap-3 shadow-sm hover:shadow-lg transition">
          <b>Quality Assurance:</b>
          <p className="text-gray-600">
            We source fabrics and garments inspired by top brands to ensure
            durability and premium feel.
          </p>
        </div>
        <div className="border rounded-lg px-8 md:px-12 py-6 flex flex-col gap-3 shadow-sm hover:shadow-lg transition">
          <b>Convenience:</b>
          <p className="text-gray-600">
            Shop easily online with smooth navigation, multiple payment
            options, and fast delivery.
          </p>
        </div>
        <div className="border rounded-lg px-8 md:px-12 py-6 flex flex-col gap-3 shadow-sm hover:shadow-lg transition">
          <b>Exceptional Customer Service:</b>
          <p className="text-gray-600">
            Our team is always ready to assist you, providing guidance on
            sizing, styling, and order support.
          </p>
        </div>
      </div>

      <NewsletterBox />
    </div>
  );
};

export default About;