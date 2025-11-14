// lib/widgets/photo_card.dart

import 'dart:convert';
import 'package:flutter/material.dart';

class PhotoCard extends StatelessWidget {
  final String photoId;
  final Map<String, dynamic> photoData;
  final bool isOwner;
  final String currentUserId;
  final VoidCallback onDelete;
  final VoidCallback onLike;
  final VoidCallback onShare;
  final VoidCallback onComment;
  final VoidCallback onEditDescription;

  const PhotoCard({
    super.key,
    required this.photoId,
    required this.photoData,
    required this.isOwner,
    required this.currentUserId,
    required this.onDelete,
    required this.onLike,
    required this.onShare,
    required this.onComment,
    required this.onEditDescription,
  });

  @override
  Widget build(BuildContext context) {
    final imageData = photoData['imageData'] as String?;
    final descricao = photoData['descricao'] as String? ?? '';
    final likes = List<String>.from(photoData['likes'] ?? []);
    final comentarios = List.from(photoData['comentarios'] ?? []);
    final isLiked = likes.contains(currentUserId);

    return Card(
      elevation: 4,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // Imagem com descrição sobreposta
          Expanded(
            child: GestureDetector(
              onLongPress: isOwner ? onEditDescription : null,
              child: Stack(
                fit: StackFit.expand,
                children: [
                  // Imagem
                  ClipRRect(
                    borderRadius: const BorderRadius.vertical(
                      top: Radius.circular(12),
                    ),
                    child: imageData != null
                        ? Image.memory(
                            base64Decode(imageData),
                            fit: BoxFit.cover,
                          )
                        : Container(
                            color: Colors.grey[300],
                            child: const Icon(
                              Icons.image,
                              size: 50,
                            ),
                          ),
                  ),

                  // Descrição sobreposta
                  if (descricao.isNotEmpty)
                    Positioned(
                      bottom: 0,
                      left: 0,
                      right: 0,
                      child: Container(
                        padding: const EdgeInsets.all(8),
                        decoration: BoxDecoration(
                          gradient: LinearGradient(
                            begin: Alignment.bottomCenter,
                            end: Alignment.topCenter,
                            colors: [
                              Colors.black.withOpacity(0.7),
                              Colors.transparent,
                            ],
                          ),
                        ),
                        child: Text(
                          descricao,
                          style: const TextStyle(
                            color: Colors.white,
                            fontSize: 12,
                            fontWeight: FontWeight.w500,
                          ),
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                    ),
                ],
              ),
            ),
          ),

          // Barra de ações
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 4),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                // Curtir
                Row(
                  children: [
                    IconButton(
                      icon: Icon(
                        isLiked ? Icons.favorite : Icons.favorite_border,
                        color: isLiked ? Colors.red : Colors.grey,
                        size: 20,
                      ),
                      onPressed: onLike,
                      padding: EdgeInsets.zero,
                      constraints: const BoxConstraints(),
                    ),
                    const SizedBox(width: 4),
                    Text(
                      '${likes.length}',
                      style: const TextStyle(fontSize: 12),
                    ),
                  ],
                ),

                // Comentar
                Row(
                  children: [
                    IconButton(
                      icon: const Icon(Icons.comment, size: 20),
                      onPressed: onComment,
                      padding: EdgeInsets.zero,
                      constraints: const BoxConstraints(),
                    ),
                    const SizedBox(width: 4),
                    Text(
                      '${comentarios.length}',
                      style: const TextStyle(fontSize: 12),
                    ),
                  ],
                ),

                // Compartilhar (apenas se for dono)
                if (isOwner)
                  IconButton(
                    icon: const Icon(Icons.share, size: 20, color: Colors.blue),
                    onPressed: onShare,
                    padding: EdgeInsets.zero,
                    constraints: const BoxConstraints(),
                  ),

                // Excluir (apenas se for dono)
                if (isOwner)
                  IconButton(
                    icon: const Icon(Icons.delete, size: 20, color: Colors.red),
                    onPressed: onDelete,
                    padding: EdgeInsets.zero,
                    constraints: const BoxConstraints(),
                  ),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
