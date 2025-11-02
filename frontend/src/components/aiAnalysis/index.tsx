import { 
  Card, 
  Flex, 
  Box,
  Spinner,
  Button,
  Text,
  VStack,
  HStack,
  Image
} from "@chakra-ui/react";
import { useState } from "react";
import { useCurrentLedger } from "@/service/currentLedgerContext";
import { useUser } from "@/service/userContext";
import { formatLocalDate } from "@/components/transactionLog/transactionLog";
import { FaChevronDown } from "react-icons/fa";
import catIcon from "@/assets/sidebar/cat.svg";
import { API_CONFIG } from "@/config/api";

type AIAnalysisCardProps = {
  color?: "white" | "grey";
  startDate?: string;
  endDate?: string;
};

const AIAnalysisCard = ({ 
  color = "white", 
  startDate, 
  endDate 
}: AIAnalysisCardProps) => {
  const { currentLedgerId } = useCurrentLedger();
  const { user } = useUser();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  // Use provided dates or default to current week
  const getDefaultDates = () => {
    const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
    const weekIndexMonStart = (d: Date) => (d.getDay() + 6) % 7; // 0..6, 0=Mon
    const startOfWeekMon = (d: Date) => addDays(startOfDay(d), -weekIndexMonStart(d));
    const begin = formatLocalDate(startOfWeekMon(new Date()));
    const end = formatLocalDate(addDays(startOfWeekMon(new Date()), 6));
    return { begin, end };
  };

  const { begin: defaultStart, end: defaultEnd } = getDefaultDates();
  const finalStartDate = startDate || defaultStart;
  const finalEndDate = endDate || defaultEnd;

  const fetchAIAnalysis = async () => {
    if (!currentLedgerId) {
      setError("No ledger selected");
      return;
    }

    if (!user?.userId) {
      setError("User not authenticated");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      
      // Call the Python AI analysis API with user ID from context
      const response = await fetch(`${API_CONFIG.MODEL_BASE_URL}/api/v1/analyze/consumption?user_id=${user.userId}&start_date=${finalStartDate}&end_date=${finalEndDate}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setAiInsight(data.ai_insights || "No insights available");
    } catch (err) {
      console.error("Failed to fetch AI analysis:", err);
      setError("Failed to load AI analysis");
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggle = () => {
    if (!isExpanded) {
      // If not expanded, expand and fetch analysis
      setIsExpanded(true);
      if (!aiInsight) {
        fetchAIAnalysis();
      }
    } else {
      // If expanded, regenerate analysis
      fetchAIAnalysis();
    }
  };

  const bgColor = color === "grey" ? "#F2F2F2" : "#FFF";

  return (
    <Card.Root 
      w="100%" 
      boxShadow="none" 
      border="none" 
      borderRadius="2xl" 
      p={2} 
      marginBottom={0}
      style={{ backgroundColor: bgColor }}
    >
      <Card.Header>
        <Flex direction="column" gap={2}>
          <Flex justify="space-between" align="center">
            <HStack spacing={2}>
              <Image 
                src={catIcon} 
                alt="AI Analysis" 
                height={5} 
                transform="scaleX(-1)"
              />
              <Card.Title>AI Cat Analysis</Card.Title>
            </HStack>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleToggle}
              disabled={isLoading}
            >
              {isExpanded ? "Regenerate" : <>Analyze <FaChevronDown /></>}
            </Button>
          </Flex>
          <Text color="gray.500" fontSize="sm">
            Let the universe's smartest creature look into your spending patterns
          </Text>
        </Flex>
      </Card.Header>
      
      {isExpanded && (
        <Card.Body py={4}>
          {isLoading ? (
            <VStack spacing={4} py={8}>
              <Spinner size="lg" color="blue.500" />
              <Text color="gray.500">Analyzing your spending patterns...</Text>
            </VStack>
          ) : error ? (
            <VStack spacing={4} py={8}>
              <Text color="red.500" textAlign="center">
                {error}
              </Text>
              <Button
                size="sm"
                colorScheme="blue"
                variant="outline"
                onClick={fetchAIAnalysis}
              >
                Try Again
              </Button>
            </VStack>
          ) : aiInsight ? (
            <Box position="relative">
              {/* Chat bubble */}
              <Box
                position="relative"
                bg="blue.100"
                borderRadius="2xl"
                p={4}
                mb={2}
                _before={{
                  content: '""',
                  position: "absolute",
                  top: "-8px",
                  left: "20px",
                  width: 0,
                  height: 0,
                  borderLeft: "8px solid transparent",
                  borderRight: "8px solid transparent",
                  borderBottom: "8px solid #dbe9fe",
                }}
              >
                <Text
                  fontSize="sm"
                  lineHeight="1.6"
                  color="gray.700"
                  whiteSpace="pre-wrap"
                >
                  {aiInsight}
                </Text>
              </Box>
            </Box>
          ) : (
            <VStack spacing={4} py={8}>
            </VStack>
          )}
        </Card.Body>
      )}
    </Card.Root>
  );
};

export default AIAnalysisCard;
