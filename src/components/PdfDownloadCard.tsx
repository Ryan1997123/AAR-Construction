import { Button } from "@/components/Button";
import downloadIcon from "@/assets/icons/file-download.svg";

const portfolioPdfHref = "/portfolio.pdf";

function DownloadIcon() {
  return (
    <span
      className="mask-icon pdf-download-icon"
      style={{ maskImage: `url("${downloadIcon}")`, WebkitMaskImage: `url("${downloadIcon}")` }}
      aria-hidden="true"
    />
  );
}

export function PdfDownloadCard() {
  return (
    <div className="pdf-download">
      <div className="pdf-download-card">
        <span className="pdf-download-card__icon"><DownloadIcon /></span>
        <div className="pdf-download-card__copy">
          <p className="eyebrow">Portfolio <span aria-hidden="true">·</span> PDF</p>
          <h2>Download the full portfolio</h2>
          <p>Our portfolio in one PDF, easy to save and share.</p>
        </div>
        <Button asChild>
          <a href={portfolioPdfHref} download="AAR Construction Portfolio.pdf">
            Download PDF <span aria-hidden="true">↓</span>
          </a>
        </Button>
      </div>
      <a className="pdf-download-mobile text-link" data-button="" href={portfolioPdfHref} download="AAR Construction Portfolio.pdf">
        Download the portfolio PDF <span aria-hidden="true">↓</span>
      </a>
    </div>
  );
}
