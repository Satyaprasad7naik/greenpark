import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

interface InternalNotificationProps {
  name: string;
  email: string;
  phone?: string;
  visitDate: string;
  partySize: number;
  message?: string;
  source: string;
  submittedAt: string;
}

export default function InternalNotification({
  name,
  email,
  phone,
  visitDate,
  partySize,
  message,
  source,
  submittedAt,
}: InternalNotificationProps) {
  return (
    <Html>
      <Head />
      <Preview>New reservation inquiry from {name}</Preview>
      <Body style={body}>
        <Container style={container}>
          <Heading style={heading}>New Green Park Inquiry</Heading>
          <Section style={table}>
            <Text style={row}><strong>Name:</strong> {name}</Text>
            <Text style={row}><strong>Email:</strong> {email}</Text>
            <Text style={row}><strong>Phone:</strong> {phone || "Not provided"}</Text>
            <Text style={row}><strong>Visit Date:</strong> {visitDate}</Text>
            <Text style={row}><strong>Party Size:</strong> {partySize}</Text>
            <Text style={row}><strong>Source:</strong> {source}</Text>
            <Text style={row}><strong>Submitted:</strong> {submittedAt}</Text>
          </Section>
          <Section style={messageBox}>
            <Text style={messageLabel}>Special Request</Text>
            <Text style={messageText}>{message || "No special request provided."}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const body = {
  backgroundColor: "#0f1a2e",
  fontFamily: '"DM Sans", Arial, sans-serif',
  padding: "20px 0",
};

const container = {
  backgroundColor: "#ffffff",
  borderRadius: "12px",
  margin: "0 auto",
  maxWidth: "620px",
  padding: "26px",
};

const heading = {
  color: "#1a2e1f",
  fontFamily: '"Cormorant Garamond", Georgia, serif',
  fontSize: "32px",
  margin: "0 0 12px",
};

const table = {
  border: "1px solid #e7e2d9",
  borderRadius: "10px",
  padding: "14px 16px",
};

const row = {
  color: "#1c1c1a",
  fontSize: "14px",
  lineHeight: "1.65",
  margin: "4px 0",
};

const messageBox = {
  backgroundColor: "#f8f4ee",
  borderRadius: "10px",
  marginTop: "16px",
  padding: "14px 16px",
};

const messageLabel = {
  color: "#8a8478",
  fontSize: "11px",
  letterSpacing: "0.16em",
  margin: "0 0 8px",
  textTransform: "uppercase" as const,
};

const messageText = {
  color: "#3d2b1f",
  fontSize: "14px",
  lineHeight: "1.7",
  margin: "0",
};
