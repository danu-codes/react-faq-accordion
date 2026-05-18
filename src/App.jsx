import { useState } from 'react';
import './App.css'

const FaqItem = () => {
  const [show, setShow] = useState(false);
  const toggleShow=()=>{
    setShow(!show);
  }
  return (
    <div className={`faq-item ${show?"active":""}`}>
      <div className="faq-item-header" onClick={toggleShow}>Heading</div>
      <div className="faq-item-body">
        <div className="faq-item-content">Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores eum, eos dolor quisquam nemo adipisci? Eum hic quo nulla ad?</div>
      </div>
    </div>
  );
}

const FaqAccordion = () => {
  return (
    <div className='faq-accordion'>
      <h2>FAQs</h2>
      <FaqItem />
      <FaqItem />
      <FaqItem />
      <FaqItem />
    </div>
  );
}

function App() {

  return (<>
    <div className='app'>
      <FaqAccordion />
    </div>
  </>
  );
}

export default App
