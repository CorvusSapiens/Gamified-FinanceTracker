import { useState as reactUseState } from "react";
import { Box, Card, Stack, Field, Input, Button, Text } from "@chakra-ui/react"
import { useNavigate } from 'react-router-dom';
import { authClient } from '../service/axios';
import { useUser } from '../service/userContext';

const useState = reactUseState;

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorResponse, setErrorResponse] = useState('');
  const [isEmailInvalid, setEmailInvalid] = useState(false);
  const [isPasswordInvalid, setPasswordInvalid] = useState(false);
  const { refreshUserInfo, clearUserInfo } = useUser()
  const navigate = useNavigate();

  const handleLogin = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setIsLoading(true);
    setErrorResponse('');
    setEmailInvalid(false);
    setPasswordInvalid(false);
    localStorage.clear();
    clearUserInfo();

    if (email.trim() === '' || email.length < 3) {
      setEmailInvalid(true);
      setIsLoading(false);
      return;
    }
    if (password.trim() === '' || password.length < 3) {
      setPasswordInvalid(true);
      setIsLoading(false);
      return;
    }

    try {
      const { data } = await authClient.post('/auth/login', { email, password });
      localStorage.setItem('token', data.accessToken);
      localStorage.setItem('role', data.role);
      await refreshUserInfo();
   
      data.role === "ADMIN" ? navigate('/store-ops') : navigate('/')
    } catch (error: any) {
      if (error?.code === 'ERR_NETWORK') setErrorResponse(error.message);
      else if (error?.response?.data) setErrorResponse(error.response.data.error || error.response.data.errors?.[0] || 'Unknown error');
      else setErrorResponse('Unknown error');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Box className="flex items-center justify-center min-h-screen bg-gray-100 px-4">
      <form onSubmit={handleLogin}>
        <Card.Root maxW="sm" w={{ base: "90%", sm: "400px" }}>
          <Card.Header>
            <Card.Title>Log in</Card.Title>
            <Card.Description>Fill in the form below to log in to your account</Card.Description>
          </Card.Header>

          <Card.Body>
            <Stack gap="4" w="full">
              {errorResponse && <Text color="red.500" fontSize="sm">{errorResponse}</Text>}
              <Field.Root invalid={isEmailInvalid}>
                <Field.Label>Email</Field.Label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                {isEmailInvalid && (<Field.ErrorText>Email is invalid</Field.ErrorText>)}
              </Field.Root>

              <Field.Root invalid={isPasswordInvalid}>
                <Field.Label>Password</Field.Label>
                <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                {isPasswordInvalid && (<Field.ErrorText>Password is too short</Field.ErrorText>)}
              </Field.Root>
            </Stack>
          </Card.Body>

          <Card.Footer>
            <Button w="full" type="submit" >Log in</Button>
          </Card.Footer>
          <Card.Footer>
            <Button w="full" type="button" 
            onClick={() => { 
              navigate('/register'); 
              // console.log('Navigating to register'); 
            }}>Register</Button>
          </Card.Footer>
        </Card.Root>
      </form>
    </Box>
  )
}
export default Login