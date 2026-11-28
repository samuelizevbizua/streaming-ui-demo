import React from "react";
import styles from "../styles/FAQ.module.css";
import DetailDrop from "./DetailDrop";
import GetStarted from "../components/GetStarted";
import Meta from "../components/Meta";

const FAQ = () => {
  const faqs = [
    { Que: "What is this interface?", Ans: "A front-end portfolio demonstration of a streaming browse experience. It is a static UI showcase, not a streaming service." },
    { Que: "Can I watch a show here?", Ans: "No. This demo presents sample screens and interface details only." },
    { Que: "Where can I explore the layout?", Ans: "Browse the sample sections on this page to see the interface components and visual states." },
    { Que: "Do I need an account?", Ans: "No account is needed. Do not enter passwords or personal information." },
    { Que: "Does this demo collect information?", Ans: "The portfolio interface does not ask for login or account details." },
    { Que: "Who built this demo?", Ans: "This educational UI demonstration was built by Samuel Izevbizua for front-end portfolio purposes." },
  ];
  return (
    <div className={`section ${styles.section}`}>
      <Meta />
      <h1 className="base-heading">Frequently Asked Questions</h1>
      <div className={`container ${styles.faqs}`}>
        {faqs.map((item, index) => (
          <DetailDrop question={item.Que} answer={item.Ans} key={index} />
        ))}
      </div>
      <br />
      <GetStarted />
    </div>
  );
};

export default FAQ;
