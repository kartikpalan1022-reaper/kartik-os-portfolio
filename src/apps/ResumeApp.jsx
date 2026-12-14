import { Download, ExternalLink, FileText } from 'lucide-react';
import { Button } from '../components/Ui';

const PDF = '/Kartik-Palan-Resume.pdf';

export default function ResumeApp() {
  return (
    <div className="flex h-full flex-col bg-black/[0.04] dark:bg-black/25">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/5 bg-white/70 px-4 py-2.5 dark:border-white/10 dark:bg-[#232327]">
        <div className="flex items-center gap-2 text-[12px] text-black/55 dark:text-white/55">
          <FileText className="h-4 w-4" />
          Kartik-Palan-Resume.pdf
        </div>
        <div className="flex gap-2">
          <Button as="a" href={PDF} target="_blank" rel="noreferrer" variant="secondary" className="h-8">
            <ExternalLink className="h-3.5 w-3.5" />
            Open
          </Button>
          <Button as="a" href={PDF} download="Kartik-Palan-Resume.pdf" className="h-8">
            <Download className="h-3.5 w-3.5" />
            Download PDF
          </Button>
        </div>
      </div>

      <div className="min-h-0 flex-1 p-3">
        <iframe
          src={`${PDF}#view=FitH`}
          title="Kartik Palan — Resume"
          className="h-full w-full rounded-lg border border-black/10 bg-white shadow-menu dark:border-white/10"
        />
      </div>
    </div>
  );
}
