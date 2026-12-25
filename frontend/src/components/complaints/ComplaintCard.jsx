import { useState } from "react";
import Card from "../ui/Card";
import Button from "../ui/Button";
import { complaintPhotoUrl } from "../../utils/urls";
export default function ComplaintCard({ complaint, onEdit, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  return (
    <Card>
      {complaint.photo_path && (
        <img
          src={complaintPhotoUrl(complaint)}
          alt={complaint.title}
          className="mb-3 h-40 w-full rounded-xl object-cover"
        />
      )}
      <p className="text-lg font-semibold text-slate-900">{complaint.title}</p>
      <p className="text-slate-600">{complaint.category}</p>
      <p className="mt-2 text-sm text-slate-600">{complaint.description}</p>
      <p className="mt-2 text-sm font-medium capitalize text-slate-700">
        Status: {complaint.status.replace("_", " ")}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {confirming ? (
          <>
            <Button variant="danger" onClick={() => onDelete(complaint)}>
              Yes, delete
            </Button>
            <Button variant="outline" onClick={() => setConfirming(false)}>
              Cancel
            </Button>
          </>
        ) : (
          <>
            <Button variant="outline" onClick={() => onEdit(complaint)}>
              Edit
            </Button>
            <Button variant="ghost" onClick={() => setConfirming(true)}>
              Delete
            </Button>
          </>
        )}
      </div>
    </Card>
  );
}