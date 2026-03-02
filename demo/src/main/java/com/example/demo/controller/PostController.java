package com.example.demo.controller;


import com.example.demo.DTO.PostDTO;
import com.example.demo.entity.PostUser;
import com.example.demo.repository.PostRepository;
import com.example.demo.repository.PostUserRepository;
import com.example.demo.service.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/post/v1")
public class PostController
{
   @Autowired
    PostService postService;
    @Autowired
    private PostRepository postRepository;
    @Autowired
    private PostUserRepository postUserRepository;

    @PostMapping("/create")
    public ResponseEntity<?> createPost(@RequestBody PostDTO postDTO , Authentication authentication)
    {
        PostUser postUser = postUserRepository.findByEmail(authentication.getName()).get();
        PostDTO post = postService.createPost(postDTO, postUser.getId());
        return new ResponseEntity<>(post,HttpStatus.CREATED);

    }

    @GetMapping("/getallpost")
    public ResponseEntity<?> getallPostOfUser(Authentication authentication)
    {
        String name = authentication.getName();
        PostUser postUser = postUserRepository.findByEmail(name).get();
        List<PostDTO> allPost = postService.getAllPost(postUser.getId());
        return new ResponseEntity<>(allPost,HttpStatus.OK);

    }


}
