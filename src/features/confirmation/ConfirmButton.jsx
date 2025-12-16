import { FaCheckCircle } from "react-icons/fa";
import { useLanguage } from "../../hooks/useLanguage";
import texts from "../../lang/texts";

const ConfirmButton = ({ onClick, loading = false }) => {
  const { language } = useLanguage();

  return (
    <button
      className="btn btn-warning d-flex align-items-center justify-content-center gap-2 fw-bold px-4 py-2"
      onClick={onClick}
      disabled={loading}
      style={{
        position: "relative",
        overflow: "hidden",
      }}
    >
      {loading ? (
        <>
          <span
            className="spinner-border spinner-border-sm"
            role="status"
            aria-hidden="true"
          ></span>
          <span>{texts[language].confirming || "Confirming..."}</span>
        </>
      ) : (
        <>
          <FaCheckCircle size={18} />
          <span>{texts[language].confirm || "Confirm"}</span>
        </>
      )}
    </button>
  );
};

export default ConfirmButton;
