export default function FormFeedback({ error, success, className, errorClass }: { error: string; success: string; className: string; errorClass: string }) {
  return (
    <div aria-live="polite">
      {(error || success) && <p className={`${className} ${error ? errorClass : ""}`} role={error ? "alert" : undefined}>{error || success}</p>}
    </div>
  );
}

