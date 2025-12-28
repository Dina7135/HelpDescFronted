import { useFetcher } from "react-router-dom";
import PriorityHighIcon from '@mui/icons-material/PriorityHigh';
import {type SelectChangeEvent, type SxProps} from "@mui/material";
import {useState } from "react";
import MySelect from "../mySelect";
import { useSelector } from "react-redux";
import type { RootState } from "../../../store/store";
import type { priority } from "../../../types/tickets";

interface SetStatusProps {
    ticketId: number,
    statusId: number,
    assignedToId: number,
    currentPriorityId?: number,
    containerSx?: SxProps;
}

const ChangePriority = ({ ticketId, statusId, assignedToId, currentPriorityId, containerSx }: SetStatusProps) => {

    const priorities = useSelector((state: RootState) => state.data.priorities);
    const fetcher = useFetcher();
    const [selectedPriority, setSelectedPriority] = useState<number | string>(currentPriorityId || '');


    const handleChange = (event: SelectChangeEvent<string>) => {
        const selectedPriority = event.target.value;
        setSelectedPriority(parseInt(selectedPriority));

        const formData = new FormData();
        formData.append("status_id", statusId.toString());
        formData.append("priority_id", selectedPriority.toString());
        formData.append("assigned_to", assignedToId ? assignedToId.toString() : "2");
         formData.append("intent", "change_priority");


        fetcher.submit(formData, {
            method: "patch",
            action: `/changePriority/${ticketId}`,
        });
    };
    return (
        <MySelect<priority> arr={priorities}
            handleChange={handleChange}
            selectedStatus={selectedPriority}
            containerSx={containerSx}
            loading={fetcher.state !== "idle"}
            error={null}
            type="priority"
            icon={<PriorityHighIcon />}
        />

    );
};

export default ChangePriority;

