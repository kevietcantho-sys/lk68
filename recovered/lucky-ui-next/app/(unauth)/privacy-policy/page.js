import flightNode from "./page.flight-data";
import { renderRecoveredFlightNode } from "../../../lib/renderRecoveredFlightNode";

export default function RecoveredStaticPage() {
  return renderRecoveredFlightNode(flightNode);
}
