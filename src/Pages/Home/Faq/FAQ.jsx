import React from "react";
import { FaArrowRight } from "react-icons/fa";

const FAQ = () => {
  return (
    <section className=" py-16 px-6">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Frequently Asked Question (FAQ)</h2>
        <p className="text-gray-600">
          Enhance posture, mobility, and well-being effortlessly with Posture Pro.
          Achieve proper alignment, reduce pain, and strengthen your body with ease!
        </p>
      </div>

      <div className="max-w-3xl mx-auto space-y-3">
        {/* Question 1 */}
        <div className="collapse collapse-arrow  rounded-lg bg-white">
          <input type="radio" name="faq-accordion" defaultChecked />
          <div className="collapse-title text-lg font-medium ">
            How does this posture corrector work?
          </div>
          <div className="collapse-content text-gray-600">
            <p>
              A posture corrector works by providing support and gentle alignment to
              your shoulders, back, and spine, encouraging you to maintain proper
              posture throughout the day. Here’s how it typically functions: A posture
              corrector works by providing support and gentle alignment to your shoulders.
            </p>
          </div>
        </div>

        {/* Question 2 */}
        <div className="collapse collapse-arrow  rounded-lg bg-white">
          <input type="radio" name="faq-accordion" />
          <div className="collapse-title text-lg font-medium">
            Is it suitable for all ages and body types?
          </div>
          <div className="collapse-content text-gray-600">
            <p>Yes, it’s adjustable and designed to fit most body types comfortably.</p>
          </div>
        </div>

        {/* Question 3 */}
        <div className="collapse collapse-arrow  rounded-lg bg-white">
          <input type="radio" name="faq-accordion" />
          <div className="collapse-title text-lg font-medium">
            Does it really help with back pain and posture improvement?
          </div>
          <div className="collapse-content text-gray-600">
            <p>Yes, consistent use helps improve posture and reduce discomfort.</p>
          </div>
        </div>

        {/* Question 4 */}
        <div className="collapse collapse-arrow  rounded-lg bg-white">
          <input type="radio" name="faq-accordion" />
          <div className="collapse-title text-lg font-medium">
            Does it have smart features like vibration alerts?
          </div>
          <div className="collapse-content text-gray-600">
            <p>Some advanced models come with vibration reminders.</p>
          </div>
        </div>

        {/* Question 5 */}
        <div className="collapse collapse-arrow  rounded-lg bg-white">
          <input type="radio" name="faq-accordion" />
          <div className="collapse-title text-lg font-medium">
            How will I be notified when the product is back in stock?
          </div>
          <div className="collapse-content text-gray-600">
            <p>You’ll receive an email notification once it’s restocked.</p>
          </div>
        </div>
      </div>

      {/* Button */}
      <div className="text-center mt-8">
        <button className="btn btn2  text-black rounded-full px-6">
          See More FAQ’s <FaArrowRight className="ml-2" />
        </button>
      </div>
    </section>
  );
};

export default FAQ;
