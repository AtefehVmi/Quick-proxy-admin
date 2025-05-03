import TicketDetails from "@/modules/Tickets/TicketDetails";
import { getTicket } from "@/services/SSRApi";
import React from "react";

export const metadata = {
	title: "Ticket Details | Resi.gg Admin",
};

async function Ticket({ params }) {
	const { id } = params;
	const ticket = await getTicket(id);

	if (ticket.error && ticket.status === 404) {
		redirect("/tickets");
	}

	return (
		<div className="px-2.5 md:px-5">
			<TicketDetails ticket={ticket} />
		</div>
	);
}

export default Ticket;
