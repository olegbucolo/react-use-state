
export function DataButton({ buttonName, langDesc, setCurrP }) {
    return (
        <button type="button" className="btn btn-primary me-2" onClick={() => setCurrP(langDesc)}>{buttonName}</button>
    )
}