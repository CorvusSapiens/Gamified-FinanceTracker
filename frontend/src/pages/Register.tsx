import { useState as reactUseState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Card, Stack, Field, Input, Button, Text } from "@chakra-ui/react";
import { authClient } from "../service/axios";
import type { interopRequireDefault } from "storybook/internal/common";

const useState = reactUseState;

export const Register = () => {
  const navigate = useNavigate();
  const [isRedirecting, setRedirecting] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail]     = useState("");
  const [password, setPassword] = useState("");
  const [errorResponse, setErrorResponse] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isEmailInvalid, setEmailInvalid] = useState(false);
  const [isPasswordInvalid, setPasswordInvalid] = useState(false);

  const handleRegister = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setErrorResponse("");
    setSuccessMessage("");
    setEmailInvalid(false);
    setPasswordInvalid(false);

    const form = e?.currentTarget;
    const emailInput = form?.querySelector('input[type="email"]') as HTMLInputElement | null;

    if (emailInput && !emailInput.validity.valid) {
      setEmailInvalid(true);
      return
    }

    if (password.trim() === "" || password.length < 6) { setPasswordInvalid(true);  }

    try {
      await authClient.post("/auth/register", { username, email, password, admin: false });
      setSuccessMessage("Account creation successfull.");
      setUsername("");
      setEmail("");
      setPassword("");

      setRedirecting(true);
      setTimeout(() => {
        navigate("/login");
      }, 1500);
    
    } catch (error: any) {
      if (error?.response) {
        console.error(error.response.data)
        setErrorResponse(error.response.data.error || "Unknown error")
      } else if (error?.code === "ERR_NETWORK") {
        setErrorResponse(error.message)
      } else {
        setErrorResponse("Unknown error")
      }
    }
  };

  return (
    <Box className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <form onSubmit={handleRegister}>
        <Card.Root maxW="sm" w={{ base: "90%", sm: "400px" }}>
          <Card.Header>
            <Card.Title>Register</Card.Title>
            <Card.Description>Create your account</Card.Description>
          </Card.Header>

          <Card.Body>
            <Stack gap="4" w="full">
              {errorResponse && <Text color="red.500" fontSize="sm">{errorResponse}</Text>}
              {successMessage && (
                <>
                  <Text color="green.600" fontSize="sm">{successMessage}</Text>
                  {isRedirecting && <Text color="blue.500" fontSize="sm">Redirecting to login...</Text>}
                </>
              )}

              <Field.Root >
                <Field.Label>Username</Field.Label>
                <Input value={username} onChange={(e) => setUsername(e.target.value)} />
              </Field.Root>

              <Field.Root invalid={isEmailInvalid}>
                <Field.Label>Email</Field.Label>
                <Input type="email" value={email} 
                onChange={(e) => setEmail(e.target.value)}
                required
              />
                {isEmailInvalid && <Field.ErrorText>Enter a valid email address</Field.ErrorText>}
              </Field.Root>

              <Field.Root invalid={isPasswordInvalid}>
                <Field.Label>Password</Field.Label>
                <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                {isPasswordInvalid && <Field.ErrorText>Password must be at least 6 characters</Field.ErrorText>}
              </Field.Root>
            </Stack>
          </Card.Body>

          <Card.Footer>
            <Button w="full" type="submit" >Register</Button>
          </Card.Footer>
        </Card.Root>
      </form>
    </Box>
  );
};

export default Register;