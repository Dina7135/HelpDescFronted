import { useFetcher } from "react-router-dom";
import { type SelectChangeEvent, type SxProps } from "@mui/material";
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { useState } from "react";
import MySelect from "./mySelect";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import type { status } from "../../service/tickets";

interface SetStatusProps {
    ticketId: number,
    priorityId: number,
    assignedToId: number,
    currentStatusId?: number
    containerSx?: SxProps;
}

const SetStatus = ({ ticketId, priorityId, assignedToId, currentStatusId, containerSx }: SetStatusProps) => {
    const fetcher = useFetcher();

    const statuses = useSelector((state: RootState) => state.data.statuses);
    const [selectedStatus, setSelectedStatus] = useState<number | string>(currentStatusId || '');

    const handleChange = (event: SelectChangeEvent<string>) => {
        const newStatusId = event.target.value;

        setSelectedStatus(parseInt(newStatusId));

        const formData = new FormData();
        formData.append("status_id", newStatusId);
        formData.append("priority_id", priorityId.toString());
        formData.append("assigned_to", assignedToId ? assignedToId.toString() : "2");
        formData.append("intent", "change_status");


        fetcher.submit(formData, {
            method: "patch",
            action: `/setStatus/${ticketId}`,
        });

    };

    return (
        <MySelect<status> arr={statuses}
            handleChange={handleChange}
            selectedStatus={selectedStatus}
            containerSx={containerSx}
            loading={fetcher.state !== "idle"}
            error={null}
            type="status"
            icon={<CheckCircleOutlineIcon />}
        />
    );
}


export default SetStatus;
