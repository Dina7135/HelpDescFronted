import { useFetcher } from "react-router-dom";
import { type user } from "../../../service/tickets";
import { useState } from "react";

import { type SelectChangeEvent, type SxProps } from "@mui/material";
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import MySelect from "../mySelect";
import { useSelector } from "react-redux";
import type { RootState } from "../../../store/store";


interface ChangeAssignedToProps {
    ticketId: number;
    statusId: number;
    priorityId: number;
    currentAssignedId?: number;
    containerSx?: SxProps;
}

const ChangeAssignedTo = ({ ticketId, statusId, priorityId, currentAssignedId, containerSx }: ChangeAssignedToProps) => {
    const fetcher = useFetcher();
    const users = useSelector((state: RootState) => state.data.users);
    const [selectedUser, setSelectedUser] = useState<number | string>(currentAssignedId || '');
    const agents = users?.filter(user => user.role === "agent") || [];

    const handleChange = (event: SelectChangeEvent<string>) => {
        const selectedAssigned = event.target.value;

        setSelectedUser(parseInt(selectedAssigned));

        const formData = new FormData();
        formData.append("status_id", statusId.toString());
        formData.append("priority_id", priorityId.toString());
        if (selectedAssigned) {
            formData.append("assigned_to", selectedAssigned);
        } else {
            formData.append("assigned_to", "");
        }

        fetcher.submit(formData, {
            method: "patch",
            action: `/changeAssignedTo/${ticketId}`,
        });
        
    };
    return (
        <MySelect<user>
            arr={agents}
            handleChange={handleChange}
            selectedStatus={selectedUser}
            containerSx={containerSx}
            loading={fetcher.state !== "idle"}
            error={null}
            type="assigned"
            icon={<AccountCircleIcon />} />

    );
}

export default ChangeAssignedTo;