package com.example.demo.DTO;

import com.example.demo.entity.PostUser;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.List;

public class PostDTO
{
    private String id;

    private String title;

    private String content;

    private PostUserDTO postUserDTO;

    private String imageUrl;
    private LocalDateTime createdAt;

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public PostUserDTO getPostUserDTO() {
        return postUserDTO;
    }

    public void setPostUserDTO(PostUserDTO postUserDTO) {
        this.postUserDTO = postUserDTO;
    }

    public PostDTO() {
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

}
