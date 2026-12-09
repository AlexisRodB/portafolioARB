import { FiChevronDown } from 'react-icons/fi';
import './ScrollCue.css';

function ScrollCue({ label = 'Desliza para descubrir' }) {
  return (
    <p className="scroll-cue">
      <span>{label}</span>
      <FiChevronDown aria-hidden="true" />
    </p>
  );
}

export default ScrollCue;
