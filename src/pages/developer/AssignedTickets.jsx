import { useEffect, useState } from "react";

function AssignedTickets() {

  const [assignedTickets, setAssignedTickets] = useState([]);

  const loggedDeveloper = localStorage.getItem("loggedDeveloper");

  useEffect(() => {

    const storedTickets =
      JSON.parse(localStorage.getItem("tickets")) || [];

    const assigned = storedTickets.filter(ticket =>
      ticket.assignedTo === loggedDeveloper
    );

    setAssignedTickets(assigned);

  }, [loggedDeveloper]);


  /* START WORK */

  const startWork = (ticketId) => {

    const storedTickets =
      JSON.parse(localStorage.getItem("tickets")) || [];

    const updatedTickets = storedTickets.map(ticket => {

      if (ticket.id === ticketId) {
        return {
          ...ticket,
          status: "In Progress"
        };
      }

      return ticket;
    });

    localStorage.setItem("tickets", JSON.stringify(updatedTickets));

    const developerTickets = updatedTickets.filter(ticket =>
      ticket.assignedTo === loggedDeveloper
    );

    setAssignedTickets(developerTickets);
  };


  /* RESOLVE TICKET */

  const resolveTicket = (ticketId) => {

    const storedTickets =
      JSON.parse(localStorage.getItem("tickets")) || [];

    const updatedTickets = storedTickets.map(ticket => {

      if (ticket.id === ticketId) {
        return {
          ...ticket,
          status: "Resolved"
        };
      }

      return ticket;
    });

    localStorage.setItem("tickets", JSON.stringify(updatedTickets));

    const developerTickets = updatedTickets.filter(ticket =>
      ticket.assignedTo === loggedDeveloper
    );

    setAssignedTickets(developerTickets);
  };


  return (

    <div style={{ padding: "20px" }}>

      <h2 style={{ marginBottom: "20px" }}>
        Assigned Tickets
      </h2>

      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse"
        }}
      >

        <thead style={{ background: "#0D47A1", color: "white" }}>

          <tr>
            <th>Ticket ID</th>
            <th>Customer</th>
            <th>Email</th>
            <th>Type</th>
            <th>Priority</th>
            <th>Description</th>
            <th>Status</th>
            <th>Action</th>
          </tr>

        </thead>

        <tbody>

          {assignedTickets.length === 0 ? (

            <tr>
              <td colSpan="8" style={{ textAlign: "center" }}>
                No Assigned Tickets
              </td>
            </tr>

          ) : (

            assignedTickets.map((ticket, index) => (

              <tr key={ticket.id}>

                {/* Auto Ticket ID */}

                <td>{index + 101}</td>

                <td>{ticket.name}</td>
                <td>{ticket.email}</td>
                <td>{ticket.type}</td>
                <td>{ticket.priority}</td>
                <td>{ticket.description}</td>
                <td>{ticket.status}</td>

                <td>

                  {ticket.status === "Assigned" && (

                    <button
                      onClick={() => startWork(ticket.id)}
                      style={{
                        padding: "5px 10px",
                        background: "orange",
                        border: "none",
                        cursor: "pointer",
                        marginRight: "5px"
                      }}
                    >
                      Start Work
                    </button>

                  )}

                  {ticket.status === "In Progress" && (

                    <button
                      onClick={() => resolveTicket(ticket.id)}
                      style={{
                        padding: "5px 10px",
                        background: "green",
                        color: "white",
                        border: "none",
                        cursor: "pointer"
                      }}
                    >
                      Resolved
                    </button>

                  )}

                  {ticket.status === "Resolved" && (
                    <span style={{ color: "blue", fontWeight: "bold" }}>
                      Completed
                    </span>
                  )}

                </td>

              </tr>

            ))

          )}

        </tbody>

      </table>

    </div>

  );

}

export default AssignedTickets;