import React from "react";
import { useAppContext } from "../context/AppContext";
import logo from "../assets/logo.svg";

const HomeView: React.FC = () => {
  const { count, increment } = useAppContext();

  return (
    <>
      <img
        className="d-block mx-auto mb-4"
        src={logo}
        alt="React logo"
        width="72"
        height="57"
      />
      <h1 className="display-5 fw-bold text-body-emphasis text-success text-center">
        Welcome to ReactJS Demo
      </h1>
      <div className="col-lg-6 mx-auto">
        <p className="lead mb-4">
          ReactJS is a JavaScript library for building user interfaces. It
          builds on top of standard HTML, CSS, and JavaScript and provides a
          declarative and component-based programming model that helps you
          efficiently develop user interfaces, be they simple or complex.
        </p>
        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
          <a
            href="https://react.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-success btn-lg px-4 gap-3"
          >
            Learn more
          </a>
          <button className="btn btn-outline-secondary" onClick={increment}>
            Count is: {count}
          </button>
        </div>
      </div>
    </>
  );
};

export default HomeView;
