interface GenerateButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

const GenerateButton = ({ onClick, disabled = false }: GenerateButtonProps) => {
  return (
    <button
      className="components__generate-button"
      onClick={onClick}
      disabled={disabled}
    >
      Load Image
    </button>
  );
};

export default GenerateButton;
