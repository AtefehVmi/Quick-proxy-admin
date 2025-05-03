"use client";
import React, { useEffect, useState } from "react";
import TicketCard from "./TicketCard";
import ChatCard from "./ChatCard";
import { Button } from "@/components";
import attachIcon from "/public/img/tickets/attach.svg";
import ClosedAlert from "./ClosedAlert";
import SendButtonModal from "./ResolveTicketModal";
import useFetch from "@/hooks/useFetch";
import { createMessage } from "@/services/Api";
import { useRouter } from "next/navigation";

function TicketDetails({ ticket }) {
	const [ticketInformation, setTicketInformation] = useState(ticket);
	const [isInputVisible, setIsInputVisible] = useState(false);
	const [message, setMessage] = useState("");

	const router = useRouter();

	const { data, loading, fetch } = useFetch(createMessage, false, {
		toastOnError: true,
	});

	const handleAnswerTicketClick = () => {
		setIsInputVisible(!isInputVisible);
	};

	const handleChange = (e) => {
		setMessage(e.target.value);
	};

	const sendMessage = () => {
		const payload = {
			message: message,
			ticket: ticket.id,
		};
		fetch(payload).then(() => {
			setMessage("");
			router.refresh();
		});
	};

	useEffect(() => {
		let reversedMessages = ticket.messages;
		if (ticket?.messages) {
			reversedMessages = [...ticket.messages].reverse();
		}
		setTicketInformation({
			...ticket,
			messages: reversedMessages,
		});
	}, [ticket]);

	return (
		<div>
			<div className="grid lg:grid-cols-16 2xl:grid-cols-24 my-5">
				<div className="col-span-12 lg:col-span-5 2xl:col-span-5 h-full w-full">
					<TicketCard
						ticketInfo={ticketInformation}
						onAnswerTicketClick={handleAnswerTicketClick}
					/>
				</div>
				<div className="min-h-full col-span-12 lg:col-span-11 2xl:col-span-19 flex flex-col gap-5 justify-between">
					<div className="w-full flex flex-col gap-5">
						{ticketInformation.status === "CLOSED" && <ClosedAlert />}
						<ChatCard
							message={{
								created_at: ticket.created_at,
								message: ticket.description,
								email: ticket.user_email,
								user: ticket.user
							}}
						/>
						{ticketInformation?.messages?.reverse().map((message) => (
							<ChatCard key={message.id} message={message} />
						))}
					</div>
					{isInputVisible && (
						<div className="mt-5">
							<textarea
								type="text"
								rows={4}
								value={message}
								onChange={handleChange}
								className="w-full pl-5 pb-10 pt-5 outline-none border border-gray-300 rounded-10"
								placeholder="Type your answer here..."
							/>
							<div className="flex gap-2.5 justify-end mt-2.5">
								<Button
									icon={attachIcon}
									className={"px-8 py-2.5"}
									variant={"secondary"}
								>
									Attach File
								</Button>
								<Button
									onClick={sendMessage}
									className={"px-8 py-2.5"}
									variant={"primary"}
									loading={loading}
								>
									Send
								</Button>
							</div>
						</div>
					)}
				</div>
			</div>
		</div>
	);
}

export default TicketDetails;
