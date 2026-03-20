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

interface ContactConfirmationProps {
  name: string;
  visitDate: string;
  partySize: number;
}

export default function ContactConfirmation({
  name,
  visitDate,
  partySize,
}: ContactConfirmationProps) {
  return (
    <Html>
      <Head />
      <Preview>Your Green Park reservation inquiry is received</Preview>
      <Body style={body}>
        <Container style={container}>
          <Heading style={heading}>Green Park</Heading>
          <Text style={lead}>Namaste {name},</Text>
          <Text style={copy}>
            Thank you for sharing your reservation request. Our team has received your inquiry and will confirm
            your table shortly.
          </Text>

          <Section style={detailsBox}>
            <Text style={label}>Requested Visit</Text>
            <Text style={value}>{visitDate}</Text>
            <Text style={label}>Party Size</Text>
            <Text style={value}>{partySize} guests</Text>
          </Section>

          <Text style={copy}>
            If you need immediate assistance, reply to this email or call us at +91 80 2244 1924.
          </Text>
          <Text style={signature}>With warmth, Green Park Reservations</Text>
        </Container>
      </Body>
    </Html>
  );
}

const body = {
  backgroundColor: "#1a2e1f",
  fontFamily: '"DM Sans", Arial, sans-serif',
  padding: "20px 0",
};

const container = {
  backgroundColor: "#f5efe6",
  borderRadius: "14px",
  margin: "0 auto",
  maxWidth: "560px",
  padding: "32px",
};

const heading = {
  color: "#1a2e1f",
  fontFamily: '"Cormorant Garamond", Georgia, serif',
  fontSize: "36px",
  fontWeight: "400",
  margin: "0 0 12px",
};

const lead = {
  color: "#1c1c1a",
  fontSize: "16px",
  margin: "0 0 12px",
};

const copy = {
  color: "#3d2b1f",
  fontSize: "15px",
  lineHeight: "1.7",
  margin: "0 0 14px",
};

const detailsBox = {
  backgroundColor: "#fffaf3",
  border: "1px solid #d4cfc8",
  borderRadius: "12px",
  margin: "20px 0",
  padding: "16px",
};

const label = {
  color: "#8a8478",
  fontSize: "11px",
  letterSpacing: "0.16em",
  margin: "0 0 2px",
  textTransform: "uppercase" as const,
};

const value = {
  color: "#1a2e1f",
  fontSize: "16px",
  margin: "0 0 12px",
};

const signature = {
  color: "#b8902a",
  fontSize: "14px",
  margin: "16px 0 0",
};
