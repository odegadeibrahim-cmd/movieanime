import React from 'react';

const testimonialsData = [
    {
        name: "John Doe",
        feedback: "IBRODE provided exceptional service and support. Highly recommend!",
        position: "CEO, Example Corp"
    },
    {
        name: "Jane Smith",
        feedback: "The team at IBRODE is professional and dedicated. They exceeded our expectations!",
        position: "Marketing Director, Another Company"
    },
    {
        name: "Emily Johnson",
        feedback: "I was impressed with the quality of work and attention to detail. Thank you, IBRODE!",
        position: "Project Manager, Some Business"
    }
];

const Testimonials = () => {
    return (
        <section className="testimonials">
            <h2>What Our Clients Say</h2>
            <div className="testimonials-list">
                {testimonialsData.map((testimonial, index) => (
                    <div key={index} className="testimonial-item">
                        <p>"{testimonial.feedback}"</p>
                        <h4>- {testimonial.name}, {testimonial.position}</h4>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Testimonials;