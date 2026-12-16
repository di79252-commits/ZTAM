
import 'package:flutter/material.dart';
import 'package:flutter/cupertino.dart';

void main() {
  runApp(const FriendlyChatApp());
}

const String _firstName = 'Jan';
const String _secondName = 'Ola';

class FriendlyChatApp extends StatelessWidget {
  const FriendlyChatApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'FriendlyChat',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorSchemeSeed: Colors.purple,
        useMaterial3: true,
      ),
      home: const ChatScreen(),
    );
  }
}

class ChatScreen extends StatefulWidget {
  const ChatScreen({super.key});

  @override
  State<ChatScreen> createState() => _ChatScreenState();
}

class _ChatScreenState extends State<ChatScreen>
    with TickerProviderStateMixin {
  final _textController = TextEditingController();
  final _focusNode = FocusNode();

  final List<ChatMessage> _messages = [];

  bool _isComposing = false;
  int _messageCounter = 0;

  void _handleSubmitted(String text) {
    final messageText = text.trim();

    if (messageText.isEmpty) {
      return;
    }

    _textController.clear();

    setState(() {
      _isComposing = false;
    });

    final name = _messageCounter.isEven
        ? _firstName
        : _secondName;

    _messageCounter++;

    final message = ChatMessage(
      text: messageText,
      name: name,
      animationController: AnimationController(
        duration: const Duration(milliseconds: 700),
        vsync: this,
      ),
    );

    setState(() {
      _messages.insert(0, message);
    });

    _focusNode.requestFocus();

    message.animationController.forward();
  }

  void _clearChat() {
    for (final message in _messages) {
      message.animationController.dispose();
    }

    setState(() {
      _messages.clear();
      _messageCounter = 0;
    });

    _textController.clear();

    setState(() {
      _isComposing = false;
    });
  }

  Widget _buildTextComposer() {
    final isIOS =
        Theme.of(context).platform == TargetPlatform.iOS;

    return IconTheme(
      data: IconThemeData(
        color: Theme.of(context).colorScheme.primary,
      ),
      child: Container(
        margin: const EdgeInsets.symmetric(horizontal: 8.0),
        child: Row(
          children: [
            Flexible(
              child: TextField(
                controller: _textController,
                focusNode: _focusNode,
                onChanged: (text) {
                  setState(() {
                    _isComposing = text.trim().isNotEmpty;
                  });
                },
                onSubmitted:
                    _isComposing ? _handleSubmitted : null,
                decoration: const InputDecoration.collapsed(
                  hintText: 'Send a message',
                ),
              ),
            ),
            Container(
              margin: const EdgeInsets.symmetric(horizontal: 4.0),
              child: isIOS
                  ? CupertinoButton(
                      onPressed: _isComposing
                          ? () => _handleSubmitted(
                                _textController.text,
                              )
                          : null,
                      child: const Text('Send'),
                    )
                  : IconButton(
                      icon: const Icon(Icons.send),
                      onPressed: _isComposing
                          ? () => _handleSubmitted(
                                _textController.text,
                              )
                          : null,
                    ),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final isIOS =
        Theme.of(context).platform == TargetPlatform.iOS;

    return Scaffold(
      appBar: AppBar(
        title: const Text('FriendlyChat'),
        elevation: isIOS ? 0.0 : 4.0,
        actions: [
          IconButton(
            tooltip: 'Wyczyść czat',
            icon: const Icon(Icons.delete_outline),
            onPressed:
                _messages.isNotEmpty ? _clearChat : null,
          ),
        ],
      ),
      body: Column(
        children: [
          if (_messages.isEmpty)
            Padding(
              padding: const EdgeInsets.all(12.0),
              child: Image.asset(
                'assets/logo.png',
                height: 120,
                fit: BoxFit.contain,
              ),
            ),
          Flexible(
            child: ListView.builder(
              padding: const EdgeInsets.all(8.0),
              reverse: true,
              itemBuilder: (_, index) => _messages[index],
              itemCount: _messages.length,
            ),
          ),
          const Divider(height: 1.0),
          Container(
            decoration: BoxDecoration(
              color: Theme.of(context).colorScheme.surface,
              border: isIOS
                  ? Border(
                      top: BorderSide(
                        color: Colors.grey[200]!,
                      ),
                    )
                  : null,
            ),
            child: _buildTextComposer(),
          ),
        ],
      ),
    );
  }

  @override
  void dispose() {
    for (final message in _messages) {
      message.animationController.dispose();
    }

    _textController.dispose();
    _focusNode.dispose();

    super.dispose();
  }
}

class ChatMessage extends StatelessWidget {
  const ChatMessage({
    super.key,
    required this.text,
    required this.name,
    required this.animationController,
  });

  final String text;
  final String name;
  final AnimationController animationController;

  @override
  Widget build(BuildContext context) {
    return SizeTransition(
      sizeFactor: CurvedAnimation(
        parent: animationController,
        curve: Curves.easeOut,
      ),
      child: Container(
        margin: const EdgeInsets.symmetric(vertical: 10.0),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Container(
              margin: const EdgeInsets.only(right: 16.0),
              child: ClipOval(
                child: Image.network(
                  'https://picsum.photos/seed/${name.toLowerCase()}/100',
                  width: 40,
                  height: 40,
                  fit: BoxFit.cover,
                  errorBuilder: (context, error, stackTrace) {
                    return CircleAvatar(
                      child: Text(name[0]),
                    );
                  },
                ),
              ),
            ),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    name,
                    style: Theme.of(context).textTheme.titleMedium,
                  ),
                  Container(
                    margin: const EdgeInsets.only(top: 5.0),
                    child: Text(text),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
