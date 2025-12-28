import {  useLoaderData, useNavigate, useNavigation } from "react-router-dom";
import type { coment } from "../../service/tickets";
import { Button, Box, IconButton, Container, Typography, Stack, Avatar, Paper, CircularProgress } from "@mui/material";
import { useState } from "react";
import AddIcon from '@mui/icons-material/Add';
import AddComment from "./addConversation";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ForumIcon from '@mui/icons-material/Forum';

const stringToColor = (name: string) => {
    const colorPalette = [
        '#cc00adff', // תכלת עז
        '#3ed219ff', // כתום
        '#9e3a4aff', // אדום-קורל
        '#208AAE', // כחול-ים
        '#251c47ff',
    ];

    let hash = 0;
    for (let i = 0; i < name.length; i += 1) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }

    const index = Math.abs(hash) % colorPalette.length;
    return colorPalette[index];
};

const ShowConversation = () => {

    const Coments = useLoaderData() as coment[]
    //const fetcher = useFetcher();
    const [openAddComment, setOpenAddComment] = useState(false);
    const { user } = useSelector((state: RootState) => state.auth);
    const navigate = useNavigate();


    const currentUserCommentSx = {
        p: 2.5,
        borderRadius: '20px 20px 5px 20px',
        backgroundColor: '#0f3460',
        color: '#00d4ff', 
        border: '1px solid #00d4ff',
        boxShadow: '0 8px 25px rgba(0, 212, 255, 0.15)',
        wordBreak: 'break-word' as const,
        maxWidth: '100%'
    };

    const otherUserCommentSx = {
        p: 2.5,
        borderRadius: '20px 20px 20px 5px',
        backgroundColor: '#1a3a52', // גוון כחול עמוק יותר
        color: '#e6f1ff', // טקסט בהיר מאוד
        border: '1px solid rgba(0, 212, 255, 0.3)',
        boxShadow: '0 8px 25px rgba(0, 0, 0, 0.3)',
        wordBreak: 'break-word' as const,
        maxWidth: '100%'
    };

    const timestampSx = {
        fontSize: '0.75rem',
        color: '#00d4ff',
        display: 'block',
        mb: 0.8,
        fontWeight: 600,
        opacity: 0.9
    };

    const contentSx = {
        fontSize: '0.95rem',
        lineHeight: 1.6,
        whiteSpace: 'pre-wrap' as const,
        letterSpacing: '0.3px'
    };
    const navigation = useNavigation();
    if (navigation.state === 'loading') {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress sx={{ color: '#00d4ff' }} />
            </Box>
        );
    }

    return (
        <Container maxWidth="md" sx={{ py: 4 }}>
            {/* --- כותרת וכפתורים --- */}
            <Box sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 4,
                flexWrap: 'wrap',
                gap: 2
            }}>
                <IconButton
                    onClick={() => navigate(-1)}
                    sx={{
                        color: '#171f20ff',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            backgroundColor: 'rgba(0, 212, 255, 0.15)',
                            transform: 'scale(1.1)'
                        }
                    }}
                >
                    <ArrowBackIcon />
                </IconButton>
                <Typography
                    variant="h4"
                    component="h1"
                    sx={{
                        color: '#fff',
                        fontWeight: 'bold',
                        flex: 1,
                        textAlign: 'center',
                        textShadow: '0 2px 8px rgba(0, 212, 255, 0.2)'
                    }}
                >
                    Conversation
                </Typography>
                {/* --- כפתור הוספת תגובה --- */}
                {user?.role !== "admin" ? (
                    <Button
                        onClick={() => setOpenAddComment(true)}
                        variant="contained"
                        startIcon={<AddIcon />}
                        sx={{
                            backgroundColor: '#00d4ff',
                            color: '#1a1a2e',
                            fontWeight: 'bold',
                            boxShadow: '0 8px 25px rgba(0, 212, 255, 0.2)',
                            transition: 'all 0.3s ease',
                            '&:hover': {
                                backgroundColor: '#00b8d4',
                                boxShadow: '0 12px 35px rgba(0, 212, 255, 0.3)',
                                transform: 'translateY(-2px)'
                            }
                        }}
                    >
                        Comment
                    </Button>
                ) : null}
            </Box>

            {/* --- הוספת המודל לתגובה חדשה --- */}
            {user?.role !== "admin" && (
                <AddComment open={openAddComment} onClose={() => setOpenAddComment(false)} />
            )}

            {/* --- רשימת התגובות בעיצוב צ'אט אלגנטי --- */}
            <Stack spacing={3}>
                {Coments && Coments.length > 0 ? (
                    Coments.map((comment: coment) => {
                        const isCurrentUser = comment.author_id === user?.id;
                        const authorName = comment.author_name || 'Unknown User';
                        const commentDate = new Date(comment.created_at!).toLocaleString('he-IL');

                        return (
                            <Box
                                key={comment.id}
                                sx={{
                                    display: 'flex',
                                    justifyContent: isCurrentUser ? 'flex-end' : 'flex-start',
                                    alignItems: 'flex-end',
                                    gap: 1.5,
                                    animation: 'fadeIn 0.3s ease',
                                    '@keyframes fadeIn': {
                                        from: { opacity: 0, transform: 'translateY(10px)' },
                                        to: { opacity: 1, transform: 'translateY(0)' }
                                    }
                                }}
                            >
                                {/* --- אווטאר למשתמשים אחרים בצד שמאל --- */}
                                {!isCurrentUser && (
                                    <Avatar
                                        sx={{
                                            bgcolor: stringToColor(authorName),
                                            width: 45,
                                            height: 45,
                                            fontWeight: 'bold',
                                            fontSize: '1.1rem',
                                            border: '2px solid #00d4ff',
                                            boxShadow: '0 4px 12px rgba(0, 212, 255, 0.2)',
                                            flexShrink: 0,
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease',
                                            '&:hover': {
                                                transform: 'scale(1.1)',
                                                boxShadow: '0 6px 20px rgba(0, 212, 255, 0.3)'
                                            }
                                        }}
                                    >
                                        {authorName.charAt(0).toUpperCase()}
                                    </Avatar>
                                )}

                                {/* --- בועת התגובה --- */}
                                <Box
                                    sx={{
                                        maxWidth: '68%',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        alignItems: isCurrentUser ? 'flex-end' : 'flex-start'
                                    }}
                                >
                                    <Paper
                                        elevation={0}
                                        sx={isCurrentUser ? currentUserCommentSx : otherUserCommentSx}
                                    >
                                        {/* --- שם הכותב והזמן --- */}
                                        <Typography sx={timestampSx}>
                                            {authorName} • {commentDate}
                                        </Typography>

                                        {/* --- תוכן התגובה --- */}
                                        <Typography sx={contentSx}>
                                            {comment.content}
                                        </Typography>
                                    </Paper>
                                </Box>

                                {isCurrentUser && (
                                    <Avatar
                                        sx={{
                                            bgcolor: stringToColor(user?.name || 'Me'),
                                            width: 45,
                                            height: 45,
                                            fontWeight: 'bold',
                                            fontSize: '1.1rem',
                                            border: '2px solid #00d4ff',
                                            boxShadow: '0 4px 12px rgba(0, 212, 255, 0.2)',
                                            flexShrink: 0,
                                            cursor: 'pointer',
                                            transition: 'all 0.3s ease',
                                            '&:hover': {
                                                transform: 'scale(1.1)',
                                                boxShadow: '0 6px 20px rgba(0, 212, 255, 0.3)'
                                            }
                                        }}
                                    >
                                        {user?.name?.charAt(0).toUpperCase()}
                                    </Avatar>
                                )}
                            </Box>
                        );
                    })
                ) : (
                    /* --- תצוגה כשאין תגובות --- */
                    <Box sx={{ textAlign: 'center', mt: 12 }}>
                        <ForumIcon sx={{
                            fontSize: 100,
                            color: 'rgba(0, 212, 255, 0.2)',
                            mb: 2
                        }} />
                        <Typography variant="h5" sx={{ color: '#1d1616ff', fontWeight: 'bold', mb: 1 }}>
                            No comments yet.
                        </Typography>
                        <Typography sx={{ color: 'rgba(37, 33, 33, 0.6)', fontSize: '0.95rem' }}>
                            Be the first to add a comment to this conversation.
                        </Typography>
                    </Box>
                )}
            </Stack>
        </Container>
    );
};

export default ShowConversation;