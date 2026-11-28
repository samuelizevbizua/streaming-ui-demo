import getStartedStyles from "../styles/GetStarted.module.css";

const GetStarted = () => (
  <div className={getStartedStyles["get-started"]}>
    <p className={`base-text ${getStartedStyles.ready}`}>Explore this streaming interface demo. No account or personal information is needed.</p>
    <a className="base-button" href="https://samuelizevbizua.github.io/" style={{ display: "inline-grid", placeItems: "center" }}>View Portfolio</a>
  </div>
);

export default GetStarted;
