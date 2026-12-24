import Button from "../Button";

const BookCounter = ({ id, value, onChange }) => (
  <div className="flex items-center gap-2">
    <Button onClick={() => onChange(id, Math.max(0, value - 1))}>
      −
    </Button>
    <span className="w-6 text-center tabular-nums">{value}</span>
    <Button onClick={() => onChange(id, value + 1)}>
      +
    </Button>
  </div>
);

export default BookCounter;